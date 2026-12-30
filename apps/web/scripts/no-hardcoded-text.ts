/**
 * INV-4 — aucun texte en dur : échoue si un fichier .tsx de l'interface contient
 * - du texte JSX littéral (`<p>Bonjour</p>`) ;
 * - une chaîne littérale en enfant JSX (`{'Bonjour'}`) ;
 * - un attribut lisible en dur (`alt`, `title`, `placeholder`, `aria-label`, `aria-description`, `label`, `accessibilityLabel`).
 * Les espaces seuls et la ponctuation sans lettre sont acceptés. Tout libellé vient de `packages/i18n`.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

// Lancé par `apps/web` et `apps/mobile`, chacun depuis son dossier.
const root = process.cwd();
const SCAN = ['app', 'components'];
const TEXT_ATTRIBUTES = new Set(['alt', 'title', 'placeholder', 'aria-label', 'aria-description', 'aria-valuetext', 'label', 'accessibilityLabel', 'accessibilityHint']);
const HAS_LETTER = /\p{L}/u;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return path.endsWith('.tsx') ? [path] : [];
  });
}

type Problem = { file: string; line: number; text: string };
const problems: Problem[] = [];

function report(source: ts.SourceFile, node: ts.Node, text: string) {
  const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
  problems.push({ file: relative(root, source.fileName), line: line + 1, text: text.trim().slice(0, 60) });
}

function isLiteral(node: ts.Node): node is ts.StringLiteral | ts.NoSubstitutionTemplateLiteral {
  return ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node);
}

for (const file of SCAN.flatMap((d) => files(join(root, d)))) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (node: ts.Node) => {
    if (ts.isJsxText(node) && HAS_LETTER.test(node.text)) report(source, node, node.text);

    if (ts.isJsxExpression(node) && node.expression && isLiteral(node.expression) && HAS_LETTER.test(node.expression.text)) {
      const parent = node.parent;
      if (ts.isJsxElement(parent) || ts.isJsxFragment(parent)) report(source, node, node.expression.text);
    }

    if (ts.isJsxAttribute(node) && node.initializer) {
      const name = node.name.getText(source);
      if (TEXT_ATTRIBUTES.has(name)) {
        const init = node.initializer;
        const value = ts.isStringLiteral(init)
          ? init.text
          : ts.isJsxExpression(init) && init.expression && isLiteral(init.expression)
            ? init.expression.text
            : null;
        if (value !== null && HAS_LETTER.test(value)) report(source, node, `${name}="${value}"`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

if (problems.length > 0) {
  console.error(`Texte en dur : ${problems.length} occurrence(s). Passer par une clé de packages/i18n.`);
  for (const p of problems) console.error(`  ${p.file}:${p.line}  ${p.text}`);
  process.exit(1);
}
console.log('Texte en dur : 0 occurrence.');

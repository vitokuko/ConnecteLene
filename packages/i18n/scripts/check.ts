/**
 * Contrôle des traductions (INV-4, AD-5) :
 * - mêmes clés en français et en anglais ;
 * - syntaxe ICU valide et mêmes variables dans les deux langues ;
 * - mot interdit « besoin » / « need » (convention de l'architecture) ;
 * - typographie : apostrophe typographique, espaces fines du français (dossier §8).
 * Sort en erreur (code 1) au premier problème trouvé, avec la liste complète.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { parse, TYPE, type MessageFormatElement } from '@formatjs/icu-messageformat-parser';

type Tree = { [key: string]: string | Tree };

const here = dirname(fileURLToPath(import.meta.url));
const load = (lang: string): Tree =>
  JSON.parse(readFileSync(join(here, '..', 'messages', `${lang}.json`), 'utf8')) as Tree;

function flatten(tree: Tree, prefix = '', out = new Map<string, string>()): Map<string, string> {
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') out.set(path, value);
    else flatten(value, path, out);
  }
  return out;
}

function variables(elements: MessageFormatElement[], out = new Set<string>()): Set<string> {
  for (const el of elements) {
    // Un `select` sert aux accords (vérifié / vérifiée) : l'anglais peut s'en passer.
    if ('value' in el && el.type !== TYPE.literal && el.type !== TYPE.select) {
      out.add(String(el.value));
    }
    if (el.type === TYPE.plural || el.type === TYPE.select) {
      for (const option of Object.values(el.options)) variables(option.value, out);
    }
    if (el.type === TYPE.tag) variables(el.children, out);
  }
  return out;
}

const errors: string[] = [];
const fr = flatten(load('fr'));
const en = flatten(load('en'));

for (const key of fr.keys()) if (!en.has(key)) errors.push(`clé absente en anglais : ${key}`);
for (const key of en.keys()) if (!fr.has(key)) errors.push(`clé absente en français : ${key}`);

const parsed = new Map<string, Map<string, Set<string>>>();
for (const [lang, map] of [['fr', fr], ['en', en]] as const) {
  const vars = new Map<string, Set<string>>();
  for (const [key, value] of map) {
    if (value.trim() === '') errors.push(`[${lang}] ${key} : texte vide`);
    try {
      vars.set(key, variables(parse(value, { requiresOtherClause: true })));
    } catch (e) {
      errors.push(`[${lang}] ${key} : ICU invalide (${(e as Error).message})`);
    }
    if (/\bbesoins?\b/i.test(value) || /\bneeds?\b/i.test(value)) {
      errors.push(`[${lang}] ${key} : mot interdit « besoin » / « need », écrire « demande » / « request »`);
    }
    if (value.includes("'")) errors.push(`[${lang}] ${key} : apostrophe droite, utiliser ’`);
    if (lang === 'fr') {
      if (/[^\u202f][?!;:]/.test(value) && !/^https?:/.test(value)) {
        errors.push(`[fr] ${key} : espace fine insécable (U+202F) attendue avant ? ! : ;`);
      }
      if (/«(?!\u202f)|(?<!\u202f)»/.test(value)) {
        errors.push(`[fr] ${key} : espace fine insécable attendue à l’intérieur des « »`);
      }
    }
  }
  parsed.set(lang, vars);
}

for (const [key, frVars] of parsed.get('fr') ?? []) {
  const enVars = parsed.get('en')?.get(key);
  if (!enVars) continue;
  const a = [...frVars].sort().join(',');
  const b = [...enVars].sort().join(',');
  if (a !== b) errors.push(`${key} : variables différentes (fr: ${a || '∅'} / en: ${b || '∅'})`);
}

if (errors.length > 0) {
  console.error(`i18n : ${errors.length} erreur(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`i18n : ${fr.size} clés, 0 clé manquante, 0 erreur ICU.`);

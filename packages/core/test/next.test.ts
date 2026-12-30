import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MEMBER_HOME, nextPath, safeNext } from '../src/index';

test('safeNext accepte un chemin interne', () => {
  for (const path of ['/annuaire', '/membres/abc', '/en/fil', '/cercles/finance?onglet=1', '/publications/x#r']) {
    assert.equal(safeNext(path), path);
  }
});

test('safeNext refuse une URL externe ou ambiguë (INV-3)', () => {
  for (const value of [
    'https://evil.com',
    '//evil.com',
    '/\\evil.com',
    'evil.com',
    'javascript:alert(1)',
    '/\tevil',
    '',
    undefined,
    null,
    42,
    ['/annuaire'],
    `/${'a'.repeat(600)}`,
  ]) {
    assert.equal(safeNext(value), MEMBER_HOME, String(value));
  }
});

test('safeNext ne renvoie pas vers un parcours d’accès', () => {
  for (const value of ['/connexion', '/adhesion?next=/fil', '/en/connexion', '/bienvenue/2', '/auth/callback']) {
    assert.equal(safeNext(value), MEMBER_HOME, value);
  }
});

test('safeNext utilise la page de repli fournie', () => {
  assert.equal(safeNext('https://evil.com', '/accueil'), '/accueil');
});

test('nextPath retire la langue sans rouvrir la porte à une URL externe', () => {
  assert.equal(nextPath('/en/annuaire?q=1'), '/annuaire?q=1');
  assert.equal(nextPath('/fr/membres/x'), '/membres/x');
  assert.equal(nextPath('/entreprises/x'), '/entreprises/x');
  assert.equal(nextPath('/en//evil.com'), MEMBER_HOME);
  assert.equal(nextPath('/en'), '/');
});

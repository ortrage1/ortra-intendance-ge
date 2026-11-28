// Vérifie que des questions posées en langage courant mènent à la bonne fiche en « réponse directe ».
// Lancer : npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { classerReponses, motsTapes } from '../src/scripts/recherche.ts';
import { QUESTIONS } from './questions.ts';

const dossier = new URL('../src/content/reponses/', import.meta.url);
const fiches = readdirSync(dossier).filter((f) => f.endsWith('.md')).map((f) => {
  const front = parse(readFileSync(new URL(f, dossier), 'utf8').split('---')[1]);
  return { id: f.replace(/\.md$/, ''), titre: front.titre as string, ordre: front.ordre as number, mots: [front.titre, ...(front.motsCles ?? [])].join(' ') };
});


test('les mots de question et les articles sont ignorés', () => {
  assert.deepEqual(motsTapes("Comment établir un contrat d'apprentissage ?"), ['etablir', 'contrat', 'apprentissage']);
});

for (const [question, attendues] of QUESTIONS) {
  test(`« ${question} »`, () => {
    const premiere = classerReponses(fiches, question)[0]?.id ?? '(aucune)';
    assert.ok(attendues.includes(premiere), `obtenu : ${premiere}, attendu : ${attendues.join(' ou ')}`);
  });
}

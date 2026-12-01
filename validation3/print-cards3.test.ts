import { writeFileSync } from 'node:fs';
import { it } from 'vitest';
import { BLIND_FIXTURES_3 } from './fixtures3';
import { renderCards3, shuffled } from './render-cards3';

/** Prints the study-3 card files: the canonical order plus one
 *  shuffled file per rater (seeds recorded in PROTOCOL.md order:
 *  claude 311, gpt 733, gemini 977). Report-only; asserts nothing. */
it('writes the study-3 card files', () => {
  const here = (name: string) => new URL(`./${name}`, import.meta.url);
  writeFileSync(here('BLIND-CARDS.md'), renderCards3(BLIND_FIXTURES_3) + '\n');
  writeFileSync(here('cards-claude.md'), renderCards3(shuffled(BLIND_FIXTURES_3, 311)) + '\n');
  writeFileSync(here('cards-gpt.md'), renderCards3(shuffled(BLIND_FIXTURES_3, 733)) + '\n');
  writeFileSync(here('cards-gemini.md'), renderCards3(shuffled(BLIND_FIXTURES_3, 977)) + '\n');
  console.log(`study 3 cards written for ${BLIND_FIXTURES_3.length} fixtures`);
});

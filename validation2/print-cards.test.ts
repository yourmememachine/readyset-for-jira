import { writeFileSync } from 'node:fs';
import { it } from 'vitest';
import { renderCards } from './render-cards';

it('prints the blind cards to BLIND-CARDS.md', () => {
  writeFileSync(new URL('./BLIND-CARDS.md', import.meta.url), renderCards() + '\n');
});

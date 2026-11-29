import { describe, expect, it } from 'vitest';
import {
  PICTURE_SUGGESTIONS,
  pickSuggestionIndexes,
  pickSuggestions,
  SUGGESTIONS,
  visibleSuggestions,
} from './suggestions.ts';

describe('pickSuggestions', () => {
  it('picks three different suggestions from the pool', () => {
    for (let n = 0; n < 50; n++) {
      const picked = pickSuggestions('de');
      expect(new Set(picked).size).toBe(3);
      for (const s of picked) expect(SUGGESTIONS.de).toContain(s);
    }
  });

  it('varies between calls', () => {
    const seen = new Set<string>();
    for (let n = 0; n < 30; n++) for (const s of pickSuggestions('en')) seen.add(s);
    expect(seen.size).toBeGreaterThan(10);
  });

  it('has the same number of ideas in both languages', () => {
    expect(SUGGESTIONS.en.length).toBe(SUGGESTIONS.de.length);
    expect(SUGGESTIONS.en.length).toBeGreaterThanOrEqual(20);
  });

  it('marks the picture ideas in every language', () => {
    for (const lang of ['en', 'de', 'fr', 'it'] as const) {
      expect(SUGGESTIONS[lang].length).toBe(SUGGESTIONS.en.length);
      for (const i of PICTURE_SUGGESTIONS) {
        expect(SUGGESTIONS[lang][i]).toMatch(
          /draw|photo|mal|foto|dessine|photo|disegna|acquerell/i,
        );
      }
    }
  });

  it('leaves picture ideas out when the hub has no pictures', () => {
    for (let n = 0; n < 50; n++) {
      const order = pickSuggestionIndexes(SUGGESTIONS.en.length);
      const without = visibleSuggestions(order, false);
      expect(without).toHaveLength(3);
      for (const i of without) expect(PICTURE_SUGGESTIONS.has(i)).toBe(false);
      expect(visibleSuggestions(order, true)).toEqual(order.slice(0, 3));
    }
  });
});

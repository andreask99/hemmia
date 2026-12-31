import { describe, expect, it } from 'vitest';
import { scriptedReply } from '../demo/replies.ts';
import {
  DEMO_SUGGESTIONS,
  ideasAt,
  PICTURE_SUGGESTIONS,
  pickSuggestionIndexes,
  pickSuggestions,
  SUGGESTIONS,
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
          /draw|photo|mal|zeichne|foto|dessine|photo|disegna|acquerell/i,
        );
      }
    }
  });

  it('leaves picture ideas out when the hub has no pictures', () => {
    for (let n = 0; n < 50; n++) {
      const order = pickSuggestionIndexes(SUGGESTIONS.en.length);
      const without = ideasAt(order, false, 0, 3);
      expect(without).toHaveLength(3);
      for (const i of without) expect(PICTURE_SUGGESTIONS.has(i)).toBe(false);
      expect(ideasAt(order, true, 0, 3)).toEqual(order.slice(0, 3));
    }
  });

  it('shows every idea once before any comes again', () => {
    const order = pickSuggestionIndexes(SUGGESTIONS.en.length);
    const all = Array.from({ length: 20 }, (_, n) => ideasAt(order, true, n * 3, 3)).flat();
    expect(new Set(all).size).toBe(60);
    expect(ideasAt(order, true, 60, 3)).toEqual(ideasAt(order, true, 0, 3));
  });

  it('has no idea twice, and keeps to those with a reply in the demo', () => {
    for (const lang of ['en', 'de', 'fr', 'it'] as const) {
      expect(new Set(SUGGESTIONS[lang]).size).toBe(60);
      for (const i of DEMO_SUGGESTIONS) {
        const text = SUGGESTIONS[lang][i] ?? '';
        const reply = scriptedReply({ text, photos: 0, documents: 0, lang });
        // Anything without a prepared reply gets its own first words as the title.
        expect(text.startsWith(reply.title), text).toBe(false);
      }
    }
    const order = pickSuggestionIndexes(60);
    for (const i of ideasAt(order, true, 0, 60, true)) expect(DEMO_SUGGESTIONS.has(i)).toBe(true);
  });
});

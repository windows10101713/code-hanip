import { describe, expect, it } from 'vitest';
import { glossary, glossaryCategories, searchGlossary } from '../src/content/glossary';

describe('glossary', () => {
  it('contains at least 30 uniquely named terms across all three subjects', () => {
    expect(glossary.length).toBeGreaterThanOrEqual(30);
    expect(new Set(glossary.map((entry) => entry.term)).size).toBe(glossary.length);
    for (const category of ['HTML', 'CSS', 'JavaScript']) {
      expect(glossary.filter((entry) => entry.group === category).length).toBeGreaterThanOrEqual(10);
    }
  });

  it('searches terms and definitions and respects the selected category', () => {
    expect(searchGlossary('flex', '전체').map((entry) => entry.term)).toContain('Flexbox');
    expect(searchGlossary('href', 'HTML').length).toBeGreaterThan(0);
    expect(searchGlossary('href', 'CSS')).toHaveLength(0);
    expect(searchGlossary('not-a-term', '전체')).toHaveLength(0);
    expect(glossaryCategories).toEqual(['전체', 'HTML', 'CSS', 'JavaScript']);
  });
});

import { describe, expect, it } from 'vitest';
import { translations } from './translations';

function keyPaths(obj: unknown, prefix = ''): string[] {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) return [prefix];
  return Object.entries(obj as Record<string, unknown>)
    .flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k))
    .sort();
}

function leaves(obj: unknown, prefix = ''): [string, unknown][] {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) return [[prefix, obj]];
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
    leaves(v, prefix ? `${prefix}.${k}` : k),
  );
}

describe('translations', () => {
  const langs = ['en', 'pt', 'fr'] as const;

  it.each(langs)('%s has the same key paths as es', (lang) => {
    expect(keyPaths(translations[lang])).toEqual(keyPaths(translations.es));
  });

  it.each(['es', ...langs] as const)('%s has no empty leaves', (lang) => {
    const bad = leaves(translations[lang]).filter(
      ([, v]) => typeof v !== 'string' || v.trim() === '',
    );
    expect(bad).toEqual([]);
  });

  it('exposes the redesign keys', () => {
    expect(translations.es.hero.ctaProjects).toBeTruthy();
    expect(translations.es.skills.title).toBeTruthy();
    expect(translations.es.about.stats.tests).toBeTruthy();
  });
});

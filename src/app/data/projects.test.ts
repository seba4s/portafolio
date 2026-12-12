import { describe, expect, it } from 'vitest';
import { PROJECTS } from './projects';
import { translations } from '../i18n/translations';

const LANGS = ['es', 'en', 'pt', 'fr'] as const;
const SLUGS = ['clinican', 'streamchat', 'pulso', 'one-game', 'codex', 'kuntur'];

function getPath(obj: unknown, path: string): unknown {
  return path
    .split('.')
    .reduce<unknown>((acc, k) => (acc as Record<string, unknown> | undefined)?.[k], obj);
}

describe('PROJECTS', () => {
  it('has the exact slug order, unique', () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(slugs).toEqual(SLUGS);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('only clinican is featured', () => {
    expect(PROJECTS.filter((p) => p.featured).map((p) => p.slug)).toEqual(['clinican']);
  });

  it('kuntur has no links and nothing links to claude.ai', () => {
    expect(PROJECTS.find((p) => p.slug === 'kuntur')?.links).toEqual({});
    const urls = PROJECTS.flatMap((p) => Object.values(p.links));
    expect(urls.filter((u) => u?.includes('claude.ai'))).toEqual([]);
  });

  it('keeps the current ONE GAME links', () => {
    expect(PROJECTS.find((p) => p.slug === 'one-game')?.links).toEqual({
      repo: 'https://github.com/seba4s/ONE-GAME.git',
      demo: 'https://one-game-iota.vercel.app/',
    });
  });

  it('has 2-3 metrics, except ONE GAME', () => {
    for (const p of PROJECTS) {
      if (p.slug === 'one-game') expect(p.metrics).toEqual([]);
      else expect(p.metrics.length).toBeGreaterThanOrEqual(2);
      expect(p.metrics.length).toBeLessThanOrEqual(3);
    }
  });

  it('metric values are language-neutral (numbers, symbols or known acronyms)', () => {
    for (const p of PROJECTS)
      for (const m of p.metrics)
        if (m.value !== undefined) expect(m.value).toMatch(/^[~\d.,/+%kKM ]+$|^(CI|OSPF)$/);
  });

  it('never mentions excluded topics in stack, names or texts', () => {
    const banned = /consumo|pyspark|power bi/i;
    const blob = JSON.stringify([
      PROJECTS.map((p) => [p.name, p.stack, p.metrics]),
      LANGS.map((l) => [translations[l].projectItems, translations[l].projectMetrics]),
    ]);
    expect(blob).not.toMatch(banned);
  });

  it.each(LANGS)('%s has complete texts for every project', (lang) => {
    for (const slug of SLUGS) {
      const item = (translations[lang].projectItems as Record<string, any>)[slug];
      expect(item, `${lang}/${slug}`).toBeDefined();
      for (const k of ['tagline', 'role', 'summary']) {
        expect(typeof item[k]).toBe('string');
        expect(item[k].trim()).not.toBe('');
      }
      expect(item.highlights.length).toBeGreaterThanOrEqual(2);
      expect(item.highlights.length).toBeLessThanOrEqual(4);
      expect(Array.isArray(item.architecture)).toBe(true);
    }
  });

  it('streamchat role in ES is exactly "Desarrollo en equipo"', () => {
    expect(translations.es.projectItems.streamchat.role).toBe('Desarrollo en equipo');
  });

  it.each(LANGS)('%s defines every metric labelKey', (lang) => {
    for (const p of PROJECTS)
      for (const m of p.metrics) {
        const label = getPath(translations[lang], m.labelKey);
        expect(typeof label, `${lang}:${m.labelKey}`).toBe('string');
        expect((label as string).trim()).not.toBe('');
      }
  });

  it('only ONE GAME has a cover image', () => {
    expect(PROJECTS.filter((p) => p.cover.image).map((p) => p.slug)).toEqual(['one-game']);
    for (const p of PROJECTS) expect(p.cover.accent).toMatch(/^var\(--/);
  });
});

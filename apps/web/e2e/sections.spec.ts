import { expect, test } from '@playwright/test';

// E01-REQ-04 — sources vides : sections « Prochains événements » et « Derniers articles » absentes du HTML.
// E01-REQ-05 — aucun chiffre (SHOW_FIGURES=false) ; témoignages masqués (SHOW_TESTIMONIALS=false).
test('E01-REQ-04/05 sections vides et chiffres absents', async ({ request }) => {
  for (const path of ['/', '/en']) {
    const html = await (await request.get(path)).text();
    expect(html).not.toContain('id="upcoming-events"');
    expect(html).not.toContain('id="latest-articles"');
    expect(html).not.toMatch(/Prochains événements|Upcoming events|Derniers articles|Latest articles/);
    expect(html).not.toContain('id="figures-title"');
    expect(html).not.toContain('id="testimonials-title"');
    expect(html).not.toMatch(/3[\s\u202f\u00a0,]?200/);
  }
});

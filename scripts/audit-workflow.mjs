export const meta = {
  name: 'nvgallery-gap-audit',
  description: 'Per-section pixel-perfect diff of NV Gallery clone vs original; returns ranked findings',
  phases: [{ title: 'Analyze', detail: 'one read-only agent per section diffs spec+styles+screenshots' }],
}

const ROOT = '/Users/connortipton/Projects/Test/ai-website-cloner-template'

const FINDINGS_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['section', 'findings', 'summary'],
  properties: {
    section: { type: 'string' },
    summary: { type: 'string', description: 'one-paragraph overall verdict for this section' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['category', 'severity', 'title', 'file', 'current', 'target', 'evidence', 'fix'],
        properties: {
          category: { type: 'string', enum: ['typography', 'spacing', 'geometry', 'image', 'color', 'position', 'extra-element', 'missing-element', 'interaction', 'live-drift'] },
          severity: { type: 'string', enum: ['high', 'med', 'low'] },
          title: { type: 'string', description: 'short description of the gap' },
          file: { type: 'string', description: 'clone source file, relative to repo root' },
          line: { type: ['integer', 'null'], description: 'line number in clone source if known' },
          current: { type: 'string', description: 'current value in the clone' },
          target: { type: 'string', description: 'target value from original/spec' },
          evidence: { type: 'string', description: 'which artifact + measurement proves this' },
          fix: { type: 'string', description: 'one-line concrete fix' },
        },
      },
    },
  },
}

// section key in audit artifacts -> {spec, comp, styleKeys, shotKeys, viewportNote}
const SECTIONS = [
  {
    key: 'header', label: 'SiteHeader (announcement bar + nav, transparent->white on scroll)',
    spec: 'SiteHeader.spec.md', comp: 'SiteHeader.tsx',
    styleKeys: ['header-announcement', 'header-nav'],
    shotKeys: ['header-announcement', 'header-nav', 'header-scrolled'],
    extra: 'Also read docs/audit/styles/original-header-scrolled-1440.json for the original sticky/scrolled header state. The clone header is a single fixed <header> that swaps transparent->white at scrollY>80; the original uses an in-flow header plus a separate injected sticky header. Compare announcement bar COLOR carefully (clone uses bg-nv-chartreuse).',
  },
  {
    key: 'hero-soldes', label: 'HeroSoldes (SOLDES -60% hero, "Découvrir" CTA)',
    spec: 'HeroSoldes.spec.md', comp: 'HeroSoldes.tsx',
    styleKeys: ['hero-soldes'], shotKeys: ['hero-soldes'],
    extra: 'Original desktop hero height 776, clone 774 (close). On MOBILE original 617 vs clone 506 (clone too short by 111px) — investigate image sizing/crop.',
  },
  {
    key: 'hero-video', label: 'HeroVideo (autoplay video hero)',
    spec: 'HeroVideo.spec.md', comp: 'HeroVideo.tsx',
    styleKeys: ['hero-video'], shotKeys: ['hero-video'],
    extra: 'IMPORTANT: the clone appears to overlay a large "SHAPES SPEAK" headline on this section. Verify against the original screenshot whether the original has ANY text overlay here. If the original has no such headline (or different text), this is an EXTRA-ELEMENT to flag for removal. On MOBILE original 617 vs clone 726 (clone too tall by 109px).',
  },
  {
    key: 'category-slider', label: 'CategorySlider (Produits/Pieces toggle + category cards)',
    spec: 'CategorySlider.spec.md', comp: 'CategorySlider.tsx',
    styleKeys: ['category-slider'], shotKeys: ['category-slider'],
    extra: 'Desktop original 305 vs clone 342 (clone too tall by 37px). Check toggle pills, card sizes, gaps, label typography.',
  },
  {
    key: 'brand-statement', label: 'BrandStatement (centered editorial paragraph)',
    spec: 'BrandStatement.spec.md', comp: 'BrandStatement.tsx',
    styleKeys: ['brand-statement'], shotKeys: ['brand-statement'],
    extra: 'Desktop original 274 vs clone 320 (clone too tall by 46px). Likely padding or font-size/line-height/max-width mismatch. Compare the exact paragraph text too (live-drift check).',
  },
  {
    key: 'diptych', label: 'DiptychEditorial (two-up image panels, "Le jardin")',
    spec: 'DiptychEditorial.spec.md', comp: 'DiptychEditorial.tsx',
    styleKeys: ['diptych'], shotKeys: ['diptych'],
    extra: 'Desktop heights match (805). Mobile clone taller (1182 vs 1092). Check overlay text position, image object-fit/position, CTA.',
  },
  {
    key: 'iconics', label: 'IconicsShowcase (prev/next arrows, swatches, counter, "Les iconiques")',
    spec: 'IconicsShowcase.spec.md', comp: 'IconicsShowcase.tsx',
    styleKeys: ['iconics'], shotKeys: ['iconics'],
    extra: 'Desktop heights match (805). Check arrows, color swatches, numbered counter presence/position vs original.',
  },
  {
    key: 'service-columns', label: 'ServiceColumns (3-up service blocks, "THE NV CLUB POUR LES PROS")',
    spec: 'ServiceColumns.spec.md', comp: 'ServiceColumns.tsx',
    styleKeys: ['service-columns'], shotKeys: ['service-columns'],
    extra: 'MAJOR mobile gap: original 494 vs clone 1278 (clone +784px). The original likely uses a horizontal carousel on mobile (one card visible) while the clone stacks all 3 vertically. Verify and flag as high severity. Desktop original 589 vs clone 535.',
  },
  {
    key: 'community', label: 'CommunityGallery (UGC carousel / flowbox, "Shop the look")',
    spec: 'CommunityGallery.spec.md', comp: 'CommunityGallery.tsx',
    styleKeys: ['community'], shotKeys: ['community'],
    extra: 'Desktop original 653 vs clone 512 (clone too short by 141px). Mobile original 618 vs clone 473. Check number of visible tiles, tile size, heading, CTA.',
  },
  {
    key: 'footer', label: 'SiteFooter (reassurance row + link columns + bottom bar)',
    spec: 'SiteFooter.spec.md', comp: 'SiteFooter.tsx',
    styleKeys: ['footer'], shotKeys: ['footer'],
    extra: 'The clone <footer> combines what the original splits into 3 sections: footer-reassurance, footer (columns), footer-bottom. Also read docs/audit/styles/original-footer-reassurance-{1440,390}.json and original-footer-bottom-{1440,390}.json. Compare reassurance row, column count/links, newsletter, language switcher, bottom legal bar.',
  },
]

function buildPrompt(s) {
  const styleLines = []
  for (const sk of s.styleKeys) {
    for (const vp of ['1440', '390']) {
      styleLines.push(`  - ORIGINAL styles: ${ROOT}/docs/audit/styles/original-${sk}-${vp}.json`)
      styleLines.push(`  - CLONE styles:    ${ROOT}/docs/audit/styles/clone-${sk}-${vp}.json`)
    }
  }
  const shotLines = []
  for (const sh of s.shotKeys) {
    for (const vp of ['1440', '390']) {
      shotLines.push(`  - ORIGINAL shot: ${ROOT}/docs/audit/${'original'}/${sh}-${vp}.png`)
      shotLines.push(`  - CLONE shot:    ${ROOT}/docs/audit/${'clone'}/${sh}-${vp}.png`)
    }
  }
  return `You are auditing ONE section of a pixel-perfect website clone. Target = the live original nvgallery.com; clone = a local Next.js rebuild. Your job: find every concrete visual/structural gap between clone and original for this section, with measurements.

SECTION: ${s.label}

READ ALL OF THESE (use the Read tool; PNGs render as images you can see):
- SPEC (authoritative intended values, getComputedStyle captured at clone time): ${ROOT}/docs/research/components/${s.spec}
- CLONE SOURCE (cite file:line from here): ${ROOT}/src/components/${s.comp}
- Style JSON (per-node computed styles + geometry + image natural/rendered sizes), desktop 1440 and mobile 390:
${styleLines.join('\n')}
- Matched screenshots (original vs clone), desktop 1440 and mobile 390:
${shotLines.join('\n')}

SECTION-SPECIFIC NOTES: ${s.extra}

WHAT TO PRODUCE — concrete findings only, each backed by a measurement or a visible screenshot difference. Cover these categories:
- typography: font-size, line-height, letter-spacing, weight, family deltas (compare clone JSON vs spec AND vs original JSON).
- spacing/layout: padding, margin, gap, max-width, grid/flex column deltas.
- geometry/images: element width/height; per <img> rendered size vs naturalWidth/Height vs the original's; object-fit/object-position. Flag images sized differently from the original.
- color/position: background, text color, border; element offset/alignment deltas. (e.g. announcement bar color.)
- extra-element: anything present in the CLONE but NOT in the original -> these must be REMOVED (pure 1:1 emulation). Be specific about what to delete.
- missing-element: original elements absent from the clone -> to ADD.
- interaction: note any obviously different dynamic affordance you can infer from static evidence (toggles, arrows, carousels) — but keep these low-confidence; live interaction is tested separately.
- live-drift: if the live original's CONTENT (text/campaign) differs from the spec/reference, FLAG it (do not propose changing the clone to match a new campaign).

RULES:
- Be measurement-driven. Every finding needs an evidence string naming the artifact + the numbers (e.g. "clone-brand-statement-1440.json paddingTop 64px vs original 40px").
- Give file:line into the CLONE SOURCE for each fix when you can find it (you have the source — grep/read it).
- current -> target must be exact values.
- severity: high = obviously wrong / structural / extra element; med = noticeable sizing/spacing/typography; low = sub-pixel / minor.
- Do NOT invent findings. If the section matches well, return few/no findings and say so in summary.
- Ignore tiny <=2px geometry deltas and antialiasing.

Return structured output per the schema: {section, summary, findings[]}.`
}

phase('Analyze')
const results = await parallel(
  SECTIONS.map((s) => () => agent(buildPrompt(s), { label: `audit:${s.key}`, phase: 'Analyze', schema: FINDINGS_SCHEMA }))
)

const clean = results.filter(Boolean)
const totalFindings = clean.reduce((n, r) => n + (r.findings ? r.findings.length : 0), 0)
log(`Analyzed ${clean.length}/${SECTIONS.length} sections, ${totalFindings} findings total`)

return { sections: clean, totalFindings }

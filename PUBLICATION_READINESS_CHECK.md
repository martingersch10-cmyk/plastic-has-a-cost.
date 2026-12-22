# Publication Readiness Check

Audit date: 22 December 2026  
Repository branch: `main`  
Scope: static repository inspection; this is not a legal review, accessibility certification or full browser QA.

## Results

- 11 public HTML pages were inspected. Each has a document title, a meta description and exactly one H1 heading.
- No duplicate HTML IDs or broken in-page fragment targets were found by the static checks.
- Links opening in a new tab include `rel="noopener"` or `rel="noreferrer"` in the inspected pages.
- The shared `script.js` passed Node.js syntax validation.
- The inspected static pages do not currently load advertising, analytics or tag-manager scripts. No tracking or ad scripts were activated during this audit.
- Five pages lacked Open Graph title/description metadata. Those tags were added to News, Data & Research, Organizations, Campaigns and Standards using each page's existing title and description.

## Not established by this audit

- Static checks do not establish that every external destination is reachable, safe, current or accurate.
- Static checks do not establish that the rendered site is free of layout issues on every browser/device.
- Keyboard-only, screen-reader, live map interaction and remaining tablet checks still require manual/browser testing.
- No WCAG conformance claim or legal/privacy compliance claim is made.
- No advertising provider has approved the site, and no advertising account, ad code or visitor tracking has been activated.

## Next actions

1. Complete visual and interactive browser QA, including the outstanding source-page disclaimer contrast check.
2. Review external links and the cleanup event records with outstanding details.
3. Review privacy, cookie, advertising disclosure and publisher eligibility requirements with trusted adult support and qualified advice where needed.
4. Only then decide whether to apply to an advertising provider and enable any ad code.

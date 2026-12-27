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

## Follow-up QA — 22 December 2026

### Static and live-content checks

- All 11 public HTML pages returned successfully during live content checks.
- Each public page has exactly one H1, a document title and a non-empty meta description.
- No duplicate HTML IDs, missing local file targets or broken in-page fragment targets were found in the repository-wide static link audit.
- All inspected links using `target="_blank"` include `rel="noopener"` or `rel="noreferrer"`.
- The shared JavaScript file and the inline JavaScript block on `solutions.html` pass Node.js syntax checks.
- The two shared CSS files have balanced opening and closing braces. This is a basic structural check, not a full CSS parser or visual rendering test.

### Cleanup map and organizer links

- The cleanup dataset now contains **38 records**: 26 verified listings and 12 retained with explicit notes about incomplete or provisional logistics.
- All 38 records have the required fields, valid ISO dates within the rolling 121-day window, valid coordinate ranges, HTTPS organizer URLs and unique event identities.
- All 23 unique organizer URLs returned readable pages in live content checks. This confirms reachability, not necessarily current registration availability for every event.
- One stale Heal the Bay listing was removed after its linked page was confirmed to belong to the 2026 Earth Month calendar rather than a confirmed 2027 event. The removal and updated totals are documented in `CLEANUP_MAP_AUDIT.md`.

### Deployment and known warning

- GitHub Pages deployment for commit `ab7de9484edbdbe7a3dd50398cdbe0610ef32b0d` completed successfully.
- The build reports a non-blocking Node.js 20 deprecation warning for `actions/upload-artifact@v4`; GitHub currently forces that action to run on Node.js 24. The workflow itself has not been changed in this QA pass.

### Still requires browser or human review

- Desktop, iPhone and tablet visual layout checks.
- Interactive map rendering, pin placement, popups, filters and map fallback behavior in a real browser.
- Keyboard-only navigation, focus visibility, Escape-key behavior and screen-reader checks.
- Final visual confirmation of the source-page disclaimer contrast and other dark-section text.

Shotlane was connected but had no remaining credits during this QA pass. No paid alternative browser or accessibility service was used. These checks do not constitute WCAG certification or a full cross-browser test.


### Follow-up implementation check — 22 December 2026

- GitHub Pages build for commit `1afcad583c6eefab03eb00b5f01f8461cd2055cb` completed successfully (`built`).
- Both cleanup maps now use 24×33 px teardrop pins. Event coordinates, date-tier colors, popup anchors and map drag behavior were not changed by the size adjustment.
- Follow-up source inspection found malformed inline style text in the pin wrapper and a cleanup-card class assignment. These were corrected so the pin wrapper carries the size override and event cards retain their standard card classes.
- Node.js syntax checks pass for `script.js` and the inline JavaScript in `solutions.html` after the correction.
- This source-level check does not replace a real-browser visual and interaction test. The visual appearance, map dragging, zoom behavior, popup placement and filter interactions still need a user-side check on the deployed site.


### Follow-up deployment check — 22 December 2026

- GitHub Pages build for commit `1afcad583c6eefab03eb00b5f01f8461cd2055cb` completed successfully (`built`).
- The current cleanup dataset contains 38 unique event records (26 verified and 12 retained with explicit outstanding-detail notes), dated 27 December 2026 through 17 April 2027.
- The latest map-pin size adjustment is 24×33 px. It preserves the existing event coordinates, red/yellow/green date tiers and map drag behavior.
- Node.js syntax checks pass for `script.js` and the inline JavaScript in `solutions.html`.
- This source-level check does not replace a real-browser visual and interaction test. Pin appearance, zoom anchoring, popup placement, map dragging and filter behavior still need confirmation on the deployed site.


### Repository-wide static recheck — 22 December 2026

The current `main` branch was rechecked across all 11 public HTML pages:

- All 11 pages have a language attribute, document title, non-empty meta description and exactly one H1.
- No duplicate IDs, missing local file targets or missing local fragment targets were found.
- All inspected images have `alt` attributes.
- All links using `target="_blank"` include `rel="noopener"` or `rel="noreferrer"`.
- `script.js` and the inline JavaScript on `solutions.html` pass `node --check`.
- `styles.css` and `platform.css` have balanced braces (225/225 and 154/154 respectively); this is only a basic structural check, not full CSS validation.

These checks do not test visual rendering, keyboard or screen-reader usability, external-link accuracy, or live map behavior. Those remain open for browser and human review.


### Follow-up public-site cleanup — 27 December 2026

- Removed the unlaunched Campaign Center page and its homepage, footer, navigation and site-search entries.
- Removed the newsletter sign-up teaser (no subscription service exists) and the deferred Accounts navigation link.
- Removed the later-phase contributor-submission invitation and the organization-directory development roadmap paragraph. The public organization directory and its non-endorsement notice remain.
- Updated the homepage network introduction to describe the directory and research pages that are available now.
- Preserved the Standards & Privacy disclosures that explain which services are not currently offered; these are transparency statements, not advertised controls.
- Static recheck covers 15 public HTML pages (10 top-level pages and five article pages), including document metadata, one H1 per page, duplicate IDs, local links and local fragments. Results are recorded by the current automated check; no visual browser or screen-reader test is claimed.


## Follow-up image-attribution audit — 26 December 2026

- Reviewed the five editorial Wikimedia Commons images used in the News cards, Data & Research cards and five article pages. The five Commons file pages were reachable and their displayed creators/licensing statuses were checked.
- Confirmed three images are labelled CC BY 2.0 on Commons and two are U.S. federal public-domain works. The Laysan beach-debris and NOAA net images also have Commons entries showing U.S. federal public-domain status; the site retains CC BY 2.0 attribution where that license is listed.
- Added direct CC BY 2.0 license links to News and Data & Research cards; linked public-domain labels to the relevant USGS or NPS guidance.
- Created `IMAGE_CREDITS.md` as the central source register. Four Unsplash image IDs on the Problem and Wildlife pages still need their original photo pages and photographer metadata recorded; no photographer names were guessed.
- This was a source-code and source-page review. It did not verify deployed visual rendering, image loading on every device, or constitute a legal opinion.


## Follow-up static QA — 26 December 2026

- Rechecked all 15 public HTML pages (10 top-level pages and five article pages). The HTML parser found no missing language attributes, document titles, non-empty meta descriptions or single-H1 structure.
- No duplicate IDs, missing local file targets, broken local fragment targets, missing image alt attributes or unsafe `target="_blank"` links were found in the current source.
- Shared `script.js` and the inline JavaScript on `solutions.html` pass Node.js syntax validation. The mobile navigation and site-search buttons have click handlers; map filters are wired to change handlers. This is source-level wiring inspection, not a real-browser interaction test.
- Added direct license links to the CC BY 2.0 News and Data & Research image credits, and direct agency copyright guidance links for the U.S. federal public-domain image credits. See `IMAGE_CREDITS.md` for the five Commons image records and four Unsplash photo IDs still awaiting original photographer-page identification.
- This pass did not test every external destination, live image delivery, deployed rendering, mobile/desktop visual layout, keyboard navigation or screen-reader behavior. Those remain open.


### Follow-up third-party image and privacy audit — 27 December 2026

- Copied nine unique embedded image assets into `assets/images/` and changed the public HTML references to local paths. The nine source files were optimized as JPEGs (maximum 1,600 px on the longest edge).
- Wikimedia source and license credits remain in `IMAGE_CREDITS.md`; the four Unsplash image IDs remain recorded with photographer/source-page identification marked as outstanding rather than guessed.
- Leaflet and MarkerCluster are locally hosted. The only embedded third-party service identified in the inspected public map source is the OpenStreetMap standard raster tile endpoint. Its tile requests expose ordinary request data such as IP address, User-Agent, Referer and requested tile coordinates to the tile service.
- Created `THIRD_PARTY_SERVICES_PRIVACY_AUDIT.md` documenting the current services, privacy implications, provider policies and remaining actions. This is an internal readiness record, not a published privacy notice or legal opinion.
- A live browser network audit is still required after deployment. GitHub Pages hosting/logging and OpenStreetMap tile requests remain external processing; no claim is made that the site collects or processes no personal data.

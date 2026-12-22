# Plastic Has a Cost — Practical Development Roadmap

Updated: 22 December 2026

## Strategic direction

Build a lean, professional environmental website that is ready to publish, can responsibly display advertising once approved, and can begin attracting an audience.

The initial working model is:
- **Founder:** the user leads the project, sets priorities and makes decisions.
- **AI assistance:** supports research, content, coding, testing, documentation, planning and marketing preparation.
- **One trusted adult:** helps with legal, business, financial and administrative matters that require adult involvement.

This is not a plan to establish a large organization at launch. Do not add staff structures, advisory boards, ambassador programs, organization hierarchies or complex platform systems unless a real need emerges.

The order of priority is:
1. Finish the existing website.
2. Prepare it for responsible advertising.
3. Publish and build an audience.
4. Build an audience through sustainable publishing, outreach and social channels.
5. Once an audience is established, investigate suitable monetization and funding options.
6. Improve using real visitor and content data; consider advanced features only when justified.

## Status key

- [ ] Not started.
- [~] In progress / needs review.
- [x] Completed and checked.
- **AI + user:** can be built and maintained with AI assistance and the user's own work.
- **AI + adult:** requires trusted adult involvement for account ownership, permissions, contracts or business decisions.
- **Later:** defer until audience, skills, budget or infrastructure justify it.
- **External review:** obtain appropriate qualified review before launch where applicable.

## Decision update — Questionnaire 09 (22 December 2026)

These are the user's controlling decisions for the next planning stage. They supersede conflicting provisional suggestions elsewhere in this roadmap. They do not authorize unrelated redesigns or backend work.

### Cleanup map and event operations
- Keep the smaller teardrop pins (24 × 33 px); do not change their colors, coordinates or map-drag behavior as part of this decision update.
- When a marker is selected, the intended future interaction is a popup plus a clearly highlighted matching event in the list. This is a planned improvement, not yet implemented.
- Keep the current event cards/list for now; defer any redesign until a later review.
- Review each of the 12 events with outstanding details individually before deciding whether to retain, amend or remove it. Do not treat the group as automatically verified or automatically remove all 12.
- Review the event database weekly. Check organizer pages and dates; record the review date and the evidence/uncertainty for each event.
- Expired events should disappear from the public map/list and be retained in a private internal archive. Because the GitHub Pages repository is public, do not store a supposedly private archive in that repository; use a separate private working record until a suitable controlled archive exists.

### Editorial content and launch
- Prioritize the first major article collection on plastic pollution and marine wildlife.
- Publish only when each article meets the project's research and quality standards; no fixed publishing quota.
- Use scientific accuracy with accessible explanations, clearly explaining evidence, uncertainty and source limitations.
- Aim for public launch after the first major content collection is ready.
- Friends and family are the selected initial website testers. Record their usability and content feedback and resolve significant issues before public launch.
- Initially accept public feedback and correction requests through a contact email only. Do not build a public feedback portal or account system now.

### Outreach, social media and funding
- Plan a presence on multiple social media platforms from the beginning, but select and operate only channels that can be maintained safely and consistently. No specific platforms have been selected in this questionnaire.
- Initial outreach should combine individual supporters, schools and environmental organizations. Keep outreach manageable and avoid implying formal partnerships without agreement.
- Wait until the website has an established audience before investigating advertising providers. Do not add ad scripts, tracking or placements merely because this decision has been recorded; the existing adult-support, eligibility and privacy checks remain mandatory.
- Pursue a gradual, diversified funding approach rather than relying on one source. Assess possible donations, grants, sponsorships/partnerships and carefully disclosed affiliate arrangements individually, only when practical and when adult/legal/account requirements can be met. No payment or fundraising system is approved for the current static launch.

## Progress log — 22 December 2026

### Completed in the current implementation pass
- [x] Replaced circular cleanup markers with solid teardrop SVG pins on both maps, retaining the red/yellow/green date tiers and existing event interactions. — AI + user
- [x] Fixed the homepage map loading placeholder so it clears after event data loads. — AI + user
- [x] Reduced map pins to 24×33 px without changing event coordinates, date-tier colors or map drag behavior. — AI + user
- [x] Confirmed GitHub Pages deployment for commit `1afcad583c6eefab03eb00b5f01f8461cd2055cb` completed successfully on 22 December 2026. — AI + user
- [x] Fixed the homepage map loading placeholder so it clears after event data loads. — AI + user
- [x] Reduced map pins to 24×33 px without changing coordinates, colors, anchors or map drag behavior. — AI + user
- [x] Corrected malformed inline pin/card style markup found during follow-up source inspection; cleanup event cards retain their normal card styling. — AI + user
- [x] Confirmed GitHub Pages build for commit `1afcad583c6eefab03eb00b5f01f8461cd2055cb` completed successfully on 22 December 2026. — AI + user
- [x] Rechecked the Coney Island Community Beach Cleanup against the official OnePA listing. The page confirms 24 January 2027, 8:00–11:00 a.m. SGT and a registration closing date of 24 January; it does not publish a precise beach meeting point. The event remains marked as an approximate island locator, not a verified exact meetup. — AI + user
- [x] Rendered all 11 public pages on desktop (1280px) and iPhone (393px). All returned HTTP 200 with no broken images, horizontal overflow, clipped/overlapping text or undersized tap targets. The homepage, cleanup page and climate page also passed iPad-width checks. — AI + user
- [~] Contrast issues identified in automated checks were corrected. The final source-page disclaimer color override was published after the last screenshot scan and needs one final visual confirmation. — AI + user
- [x] Added semantic page-level H1 headings to the five legacy educational pages while preserving their visual scale. — AI + user
- [x] Improved mobile navigation keyboard behavior: Escape closes the menu/search panel, and selecting a navigation link closes the menu. — AI + user
- [x] Preserved visible keyboard focus and reduced-motion CSS support. — AI + user
- [x] Added screen-reader labels and a text-list alternative description for the cleanup map. — AI + user
- [x] Audited and refreshed the cleanup feed; 38 upcoming records remain in the four-month window, including 26 verified records and 12 clearly flagged for outstanding meeting-point or confirmation details. — AI + user
- [x] Checked 23 unique organizer URLs used by the remaining event records. Some sites block automated access or return a gateway error; these require human review and are not treated as confirmed cancellations. — AI + user
- [x] Checked all 11 public HTML pages: they returned HTTP 200 in the live-site check. — AI + user
- [x] Static local-link audit: no broken local file links or missing local fragment targets were found in the checked pages. — AI + user
- [x] Document structure audit: all checked pages have a language attribute and exactly one H1; checked images have alt attributes. — AI + user
- [x] JavaScript syntax check passed with Node.js. — AI + user
- [x] Added four source-linked environmental indicator records and expanded the public source list to 21 entries. — AI + user
- [x] Rechecked the four featured indicators and three current news briefs against their linked UNEP, OECD, NOAA, FAO, IUCN and Audubon source pages. — AI + user
- [x] Added direct UNEP and WHO references for microplastic pathways and the current human-health evidence gap; revised the related educational copy to avoid overstating what is known. — AI + user
- [x] Added three dated curated environmental news briefs with original publisher links. — AI + user
- [x] Added six researched organization preview profiles with an explicit no-endorsement/no-verification notice. — AI + user
- [x] Updated the master architecture and roadmap to make the lean founder + AI + trusted-adult model, publication readiness, advertising preparation and audience growth the controlling strategy. — AI + user

## Phase 1 — Finish the public website

### Visual, technical and accessibility checks
- [x] Render and inspect desktop and iPhone screenshots for all 11 public pages.
- [ ] Visually confirm the final source-page disclaimer contrast override.
- [ ] Manually test keyboard-only navigation, visible focus and the mobile menu open/close sequence.
- [ ] Manually test with a screen reader.
- [ ] Check browser zoom and text resizing.
- [ ] Test live map interaction, filters, popup links and map fallback in a real browser.
- [ ] Review tablet layouts for the remaining pages.
- [ ] Check external links that reject automated requests; an HTTP 403 does not prove a link is broken.
- [ ] Review page titles, descriptions, metadata, navigation consistency and search behavior.
- [ ] Check mobile performance and remove unnecessary scripts or oversized assets.

### Content and credibility
- [ ] Build the first major article collection around plastic pollution and marine wildlife.
- [ ] Apply the combined editorial standard: scientifically accurate, source-led and accessible to non-specialist readers.
- [ ] Publish only when each article meets the quality standard; do not use a fixed quota as a reason to publish unfinished work.
- [ ] Review factual claims on the education pages against their cited sources.
- [ ] Check that statistics include context, units, dates, geographic scope and source.
- [ ] Review the 12 cleanup records with outstanding details individually; record the evidence and decision for each.
- [ ] Establish and follow a weekly review of the full cleanup event database.
- [ ] Remove or label expired, uncertain, recurring or unconfirmed listings.
- [ ] Ensure organization and campaign pages do not imply live verification, enrollment or measured impact.
- [ ] Ensure news and research pages do not display invented placeholder articles or data.
- [ ] Ensure planned capabilities are clearly distinguished from operational features.
- [ ] Prepare a small first group of thoroughly researched articles rather than publishing at high volume.
- [ ] Review contact, standards, privacy and editorial information so it accurately describes current practices.

## Phase 2 — Deferred monetization research (only after Phase 3 establishes an audience)

This phase is not a launch prerequisite. Do not begin it until the audience-building work in Phase 3 has established a meaningful audience.

### Research and adult-supported setup
- [ ] Begin advertising-provider research only after the website has an established audience; this is deliberately deferred. — AI + user
- [ ] When that audience threshold is reached, compare suitable advertising providers and check current publisher eligibility, content rules, traffic requirements, age requirements and payment terms. — AI + user
- [ ] Review which provider/account arrangements are appropriate for a minor and involve the trusted adult where required. — AI + adult
- [ ] Decide whether the website is ready to apply; do not assume approval or guaranteed revenue. — AI + adult
- [ ] Review applicable privacy, cookies, tracking, advertising disclosure and consent requirements for the intended audience and regions. — AI + adult / External review
- [ ] Review the website's privacy notice and advertising disclosures before any ad scripts are enabled. — AI + adult / External review

### Website placement preparation
- [ ] Defer ad placement design and implementation until provider research, adult-supported eligibility review and privacy review show that proceeding is appropriate. — AI + user / AI + adult
- [ ] Design a small number of clearly labelled advertising placements that fit the current layout. — AI + user
- [ ] Keep ads distinct from editorial content and prevent ads from obscuring navigation or content. — AI + user
- [ ] Define basic standards for inappropriate, misleading or environmentally inconsistent ads. — AI + user
- [ ] Test placements at desktop and mobile widths before activation. — AI + user
- [ ] Add provider code only after account approval and privacy/consent readiness. — AI + adult
- [ ] Test page speed, accessibility and ad behavior after activation. — AI + user

No ad network is currently approved or active. Provider investigation is deferred until the website has an established audience; no advertising scripts, tracking or placements should be activated before adult-supported eligibility and privacy reviews.

## Phase 3 — Publish, test and build an audience

### Pre-launch testing and launch gate
- [ ] Once the first major content collection is ready, conduct a small test with friends and family.
- [ ] Use feedback to resolve material usability, content accuracy and navigation issues before public launch.
- [ ] Provide a contact email as the initial route for feedback and correction requests; do not build a public submission system yet.
- [ ] Public launch follows the readiness of the first major content collection and the completion of the selected pre-launch checks.

### Search and content discovery
- [ ] Improve titles, descriptions, headings, internal links and descriptive URLs where appropriate. — AI + user
- [ ] Make key educational and research pages easy to discover from the homepage.
- [ ] Publish useful evergreen explainers supported by primary sources.
- [ ] Use a realistic editorial calendar that can be maintained consistently.
- [ ] Make cleanup-event information and articles easy to share.

### Social presence
- [ ] Prepare a multi-platform presence from the beginning, choosing channels that can be maintained reliably and safely. The exact platforms remain to be selected. — AI + user
- [ ] Prepare a consistent visual and editorial style for posts.
- [ ] Repurpose article research into short educational posts and explainers.
- [ ] Link social posts back to useful website content.
- [ ] Do not buy followers or fabricate engagement.

### Analytics
- [ ] Choose a simple, privacy-conscious analytics approach after reviewing its data collection and consent implications. — AI + adult
- [ ] Track useful measures such as page visits, popular pages, referral sources and search performance.
- [ ] Review audience data periodically and use it to improve content.
- [ ] Avoid building complex dashboards before traffic makes them useful.

### Outreach
- [ ] Begin with a manageable combination of individual supporters, schools and environmental organizations.
- [ ] Do not imply formal partnerships, endorsements or organizational approval without explicit agreement.

### Funding — gradual assessment
- [ ] Assess a mix of potential funding routes gradually, such as donations, grants, sponsorships/partnerships and disclosed affiliate relationships.
- [ ] Evaluate each route for feasibility, transparency, age/account requirements, costs and adult-supported legal/financial administration before pursuing it.
- [ ] Do not add checkout, donation or payment processing to the current static website.

### Newsletter — optional later
- [ ] Reassess a newsletter after a consistent publishing cadence is established.
- [ ] Compare simple providers, privacy terms, age/account requirements and cost. — AI + user
- [ ] Set up an account and consent/unsubscribe process with adult support where required. — AI + adult
- [ ] Launch only when there is enough useful content to send regularly.

## Phase 4 — Improve using real evidence

- [ ] Review which topics and pages attract and retain readers.
- [ ] Improve underperforming pages based on actual user needs, not vanity metrics.
- [ ] Expand regional coverage where credible local information exists.
- [ ] Consider translations only when important content can be reviewed properly.
- [ ] Review ad quality, user experience and revenue only after advertising is approved and active.
- [ ] Consider direct sponsorships or affiliate relationships only with transparent disclosures and adult-supported review. — AI + adult
- [ ] Keep editorial independence and source quality central.

## Phase 5 — Consider expansion only when justified

These are not launch requirements. Reconsider them only when there is a demonstrated audience need and enough capacity to operate them safely.

- [ ] Organization accounts, applications and dashboards. — Later
- [ ] Supabase or another production backend. — Later
- [ ] Contributor accounts and a full editorial CMS. — Later
- [ ] Built-in volunteer registration, cancellation, waiting lists and participant management. — Later / External review
- [ ] Public discussions, direct messaging or user uploads. — Later / External review
- [ ] Advanced analytics, automated data pipelines and public API services. — Later
- [ ] Native mobile application. — Later
- [ ] Formal international organization structures or ambassador programs. — Later

Before any of these are approved, assess ongoing cost, maintenance, privacy, security, moderation and safeguarding. Do not collect real personal or participant data in a prototype.

## Legal and operational guardrails

- AI-generated legal policies are drafts, not legal advice or proof of compliance.
- The trusted adult helps with matters requiring adult ownership, consent, contracts, payments or administrative authority.
- Obtain qualified legal, privacy, tax or security review when appropriate.
- Do not activate advertising or payment systems before their eligibility and privacy requirements are checked.
- Do not collect passwords, private participant details or children's personal information in the static website.
- Do not claim formal legal compliance, independent verification, accessibility certification or audited environmental impact without evidence.

## Current exclusions

- No public event-card redesign in this decision cycle; keep the current list until a later design review.
- No public feedback portal; use a contact email initially.
- No advertising-provider research until an established audience exists.
- No public archive of expired events; retain archive records privately outside the public GitHub repository.

Do not implement in the current static GitHub Pages release:
- Login, password collection or private user profiles.
- Organization dashboards or verification workflows.
- Built-in volunteer registration or participant lists.
- User uploads of identifiable people.
- Private messaging or public discussion boards.
- Payment, donation or subscription checkout.
- Paid API keys or private data access.
- Complex analytics dashboards.
- Features that imply legal compliance or independent verification has been achieved.

## Working method

1. Inspect the latest main branch before every code change.
2. Make small, focused changes rather than replacing the site wholesale.
3. Test syntax, links and page behavior where possible.
4. Keep a clear record of what was changed and what remains untested.
5. Do not claim a feature is complete until it has been checked on the live site.
6. Ask before major changes to the site's design, mission or technical direction; proceed with routine maintenance and QA.
7. Keep the project lean: do not add a feature merely because it is technically possible.


## Additional static QA — 22 December 2026

- [x] Rechecked all 11 HTML pages: each has exactly one H1, a page title and a meta description.
- [x] Checked duplicate element IDs, in-page fragment targets and external links opening in a new tab; no issues were found in these checks.
- [x] Confirmed shared JavaScript passes `node --check`.
- [x] Confirmed the static pages do not currently load advertising, analytics or tag-manager scripts. No visitor tracking was enabled during this work.
- [x] Added Open Graph title and description metadata to News, Data & Research, Organizations, Campaigns and Standards pages to improve social sharing previews.
- [x] Updated the repository README to reflect the lean founder + AI + trusted-adult operating model and the publication-first strategy.
- [ ] External link destinations still need manual review; automated/static checks do not prove that third-party pages are reachable or that their content remains current.
- [ ] Visual browser checks, live map interaction, keyboard-only testing and screen-reader testing remain outstanding.
- [ ] Advertising provider eligibility, account ownership, privacy/cookie requirements and legal disclosures must be reviewed with trusted adult support before any advertising scripts are activated.

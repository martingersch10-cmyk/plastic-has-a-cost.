# Plastic Has a Cost — Practical Development Roadmap

Updated: 21 December 2026

This roadmap focuses on what can realistically be built with AI assistance, the user's own work and parent/guardian support where needed. It avoids assuming access to professional developers, lawyers, consultants or significant funding.

## Status key

- [ ] Not started.
- [~] In progress / needs review.
- [x] Completed and checked.
- **AI + user:** can be built and maintained with AI assistance.
- **AI + parent:** requires adult involvement for account ownership, permissions or business decisions.
- **Later:** defer until the site, audience, skills or infrastructure justify it.
- **External review:** do not launch the sensitive feature without appropriate qualified review.

## Progress log — 21 December 2026

### Completed in the current implementation pass
- [x] Added semantic page-level H1 headings to the five legacy educational pages while preserving their visual scale. — AI + user
- [x] Improved mobile navigation keyboard behavior: Escape closes the menu/search panel, and selecting a navigation link closes the menu. — AI + user
- [x] Preserved visible keyboard focus and reduced-motion CSS support. — AI + user
- [x] Added screen-reader labels and a text-list alternative description for the cleanup map. — AI + user
- [x] Retired 12 past-dated cleanup records; 42 records dated today or later remain in the four-month feed. — AI + user
- [x] Checked 23 unique organizer URLs used by the remaining event records. Some sites block automated access or return a gateway error; these require human review and are not treated as confirmed cancellations. — AI + user
- [x] Checked all 11 public HTML pages: they returned HTTP 200 in the live-site check. — AI + user
- [x] Static local-link audit: no broken local file links or missing local fragment targets were found in the checked pages. — AI + user
- [x] Document structure audit: all checked pages have a language attribute and exactly one H1; checked images have alt attributes. — AI + user
- [x] JavaScript syntax check passed with Node.js. — AI + user
- [x] Added four source-linked environmental indicator records and expanded the public source list to 19 entries. — AI + user
- [x] Added three dated curated environmental news briefs with original publisher links. — AI + user
- [x] Added six researched organization preview profiles with an explicit no-endorsement/no-verification notice. — AI + user

### Still outstanding
- [ ] Render and inspect desktop and mobile screenshots, including the open mobile navigation state. — Browser test connection pending
- [ ] Manually test keyboard-only navigation and a screen reader. — AI + user
- [ ] Manually verify the event details and dates on organizer pages that block automated requests or show provisional information. — AI + user
- [ ] Check external links that reject automated requests; an HTTP 403 does not prove a link is broken. — AI + user
- [ ] Test the live map interaction, filters, popup links and fallback state in a real browser. — Browser test connection pending

The live-site HTTP checks and static source checks do not replace visual, usability, screen-reader or full accessibility testing. No WCAG conformance claim is made.

## Phase 1 — Public website foundation

### Site quality and reliability
- [ ] Audit every page for broken internal and external links. — AI + user
- [ ] Check mobile layout at common phone and tablet widths. — AI + user
- [ ] Check keyboard navigation, visible focus, heading order, landmarks and form labels. — AI + user
- [ ] Test with a screen reader and browser zoom; record known issues. — AI + user
- [ ] Improve map semantics and ensure the event list is a usable alternative to the map. — AI + user
- [ ] Check reduced-motion behavior and text/contrast readability. — AI + user
- [ ] Check JavaScript errors and map fallback behavior. — AI + user
- [ ] Review page titles, descriptions, navigation consistency and search behavior. — AI + user

### Content quality
- [ ] Review every factual claim on the education pages against the cited source. — AI + user
- [ ] Check that every statistic includes context, unit, date and source. — AI + user
- [ ] Review the 54 existing cleanup records for current dates, organizer links, location accuracy and clear event status. — AI + user
- [ ] Remove or label expired, uncertain, recurring or unconfirmed listings. — AI + user
- [ ] Ensure organization and campaign pages do not imply live verification, enrollment or measured impact. — AI + user
- [ ] Ensure news and research pages do not display invented placeholder articles or data. — AI + user
- [ ] Make all planned capabilities clearly distinguishable from operational features. — AI + user

### Publication and research
- [ ] Create a manageable first editorial calendar. — AI + user
- [ ] Prepare a small set of thoroughly researched original articles. — AI + user
- [ ] Build a consistent source-record format for statistics and research. — AI + user
- [ ] Prepare a small initial downloadable dataset only where redistribution terms permit. — AI + user
- [ ] Create an editorial checklist for citations, dates, methods, corrections and conflicts of interest. — AI + user

## Phase 2 — Audience and partnerships

- [ ] Establish a sustainable publishing schedule. — AI + user
- [ ] Research selected environmental organizations and regional partners. — AI + user
- [ ] Add regional pages only where credible local sources and useful content exist. — AI + user
- [ ] Prepare reviewed translations after English content is stable. — AI + user
- [ ] Compare simple newsletter providers and their privacy/age/account requirements. — AI + parent
- [ ] Launch a newsletter only after a suitable adult-supported account and consent process are in place. — AI + parent
- [ ] Track useful, privacy-conscious audience measures. — AI + user

## Phase 3 — Backend prototype (not a public launch)

- [ ] Define minimum requirements for accounts, organizations and events. — AI + user
- [ ] Compare low-cost managed backend options, including ongoing cost and maintenance. — AI + user
- [ ] Create a non-production prototype with test data only. — Later
- [ ] Define roles, access controls, data retention and deletion behavior. — Later
- [ ] Conduct security, privacy and safeguarding review before real users or personal data are involved. — External review
- [ ] Obtain appropriate adult approval for any service accounts or contracts. — AI + parent

## Phase 4 — Action network operations

- [ ] Organization applications and verification. — Later
- [ ] Event submission and approval workflow. — Later
- [ ] Organizer dashboard and event updates. — Later
- [ ] Built-in event registration and participant management. — Later / External review
- [ ] Moderation, reporting and appeals. — Later / External review
- [ ] User profiles, discussions and volunteer histories. — Later / External review
- [ ] Impact reporting with methodology and review status. — Later

## Phase 5 — Sustainable business

- [ ] Prepare a realistic operating budget and cost forecast. — AI + user
- [ ] Research grants and eligibility without submitting applications prematurely. — AI + user
- [ ] Research advertising, sponsorship and affiliate suitability. — AI + user
- [ ] Review business structure, contracts, taxes, platform terms and payment eligibility with a parent/guardian. — AI + parent
- [ ] Activate any revenue stream only after required adult ownership and compliance checks. — AI + parent / External review
- [ ] Consider paid organization services and API tiers only after demand and costs are demonstrated. — Later

## Current exclusions

Do not implement in the static GitHub Pages release:
- Password collection or login.
- Private profiles or participant lists.
- Built-in event registration.
- User uploads of identifiable people.
- Private messaging or public discussion boards.
- Payment, donation or subscription checkout.
- Paid API keys or private data access.
- Claims that legal compliance, verification, accessibility certification or impact audits have been achieved.

## Working method

1. Inspect the latest main branch before every code change.
2. Make small, focused changes rather than replacing the site wholesale.
3. Test syntax, links and page behavior where possible.
4. Keep a clear record of what was changed and what remains untested.
5. Do not claim a feature is complete until it has been checked in the live site.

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

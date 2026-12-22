# Plastic Has a Cost — Master Platform Architecture

Updated: 22 December 2026

## 1. Product direction

Plastic Has a Cost is planned as an international environmental publication and action platform. Plastic pollution remains central, with connected coverage of ocean conservation, wildlife and biodiversity, climate change, waste management and sustainable living.

Long-term ambitions:
- A credible international environmental publication.
- A global directory and discovery platform for environmental action.
- A sustainable media and technology business.
- Measurable environmental and educational impact.

These are long-term ambitions, not claims that every capability is already operational.

## 2. Brand and experience

- Brand palette: deep navy #082B45, ocean blue #087EAA, turquoise #28B8B0, ice white #F1F8FA.
- Modern sans-serif typography, clean editorial layouts and relevant, properly licensed ocean and wildlife imagery.
- Main navigation: Home; News; The Issue; Take Action; Sustainable Living; Data & Research.
- Homepage journey: discover → participate → connect → learn → stay informed.
- Emotional, action-oriented hero followed immediately by the Global Cleanup Map.
- Visually rich, interactive experience, while keeping navigation and essential information understandable.
- Mobile-first website; a native app is not an initial requirement.
- Homepage may show regionally relevant information and optional recommendations as these capabilities become available.
- Language selector and browser-language suggestion are planned. English is the first publication language; translations should be introduced progressively and reviewed for important content.
- Regional pages and local contributions should be introduced as reliable sources and partnerships become available.

## 3. Accessibility

The user-selected ambition is WCAG 2.2 Level AAA wherever practical. This is a target, not a claim of certification or guaranteed conformance.

The implementation should:
- Treat WCAG 2.2 AA as a practical baseline for development and testing, while pursuing applicable AAA improvements where feasible.
- Support keyboard navigation, visible focus, semantic headings and landmarks, screen readers, text resizing, sufficient contrast, reduced motion, captions and transcripts.
- Provide a non-map alternative for map information, such as the event list.
- Test pages with automated checks and manual keyboard and screen-reader review.
- Record known limitations and fix barriers progressively.

No accessibility level should be advertised as achieved until the relevant scope has been tested. An automated scan alone is not an accessibility audit.

## 4. Publication

- Curated international news summaries must identify the original publisher, author/date where available, and source link; summaries must be distinguished from original reporting.
- Original journalism may include investigations, interviews, explainers, local reporting and solutions-focused features.
- Accuracy, source transparency and depth take priority over publishing frequency.
- Editorial review and fact-checking precede publication. Contributors do not publish directly.
- Contributor workflow: submit → review → edit/fact-check → publish.
- Public contributor profiles and role labels are a later feature; credentials must not be implied unless checked.
- Planned newsletters: Weekly Environmental Briefing and Monthly Deep Dive. Start with a simple external newsletter service only when there is a clear publishing cadence and the account/subscription arrangements are suitable.
- Corrections should be explained transparently. A full editorial CMS is not required for the initial static publication.

## 5. Global Cleanup Map and action discovery

Initial, feasible scope:
- A read-only map and event list using a small, curated set of public event records.
- Filters for date range, event type and country where reliable fields exist.
- Direct links to the organizer's own event information or registration page.
- A visible reminder that dates, availability, meeting points and participation requirements can change and must be confirmed with the organizer.
- The event list remains available if the map library or map tiles fail.
- Event dates and links should be reviewed periodically. Past events should not be presented as upcoming.

Long-term scope, not part of the initial static website:
- Event submissions and approval queues.
- Organizer accounts and dashboards.
- Built-in registration, participant lists, waiting lists and notifications.
- Event discussions, volunteer matching and personal volunteer histories.
- Impact reports and verified participation records.

These later functions require a secure backend, defined operating procedures, privacy controls and safeguarding appropriate to the users and jurisdictions involved.

## 6. Organizations and campaigns

Initial scope:
- Publish researched public information about selected environmental organizations.
- Clearly identify the source and date of profile information.
- Do not label an organization or event as verified unless a documented review has actually occurred.
- Campaign pages may explain initiatives, but must not display invented participation or impact totals.

Later scope:
- Organization accounts, applications and role-based dashboards.
- Type-specific verification criteria for nonprofits/NGOs, educational institutions and other organizations.
- Separate organization verification from event verification.
- Organization-led and platform-led campaigns.
- Campaign reporting that separates targets from actual results, estimates from measured values, and reviewed information from unreviewed submissions.
- Event-focused discussions and volunteer coordination, only after moderation and safety systems exist.

## 7. Data and research

Initial scope:
- Curated statistics and research explanations with original sources, publication dates, units, methods, geographic scope and limitations where available.
- CSV and Excel downloads prepared from credible public data when the dataset's license and terms permit redistribution.
- Basic interactive charts and country/region/time comparisons where comparable data exists.
- Clearly distinguish peer-reviewed studies, institutional reports, preprints and working papers.
- Do not imply that incomplete or conflicting data is definitive.

Later scope:
- Central data catalogue with historical versions and revision history.
- Formal editorial review of data corrections.
- Automated retrieval with human validation before publication.
- Public API with a free basic tier and paid professional tiers, only after licensing, infrastructure, documentation and operating costs are understood.

A well-sourced static research library is a valid first release; a custom database and API are not prerequisites.

## 8. Governance, editorial trust and privacy

- The public standards page must distinguish current practice from planned policies.
- Sponsorship, advertising and affiliate relationships must be disclosed.
- Payment must never determine organization verification, event verification or editorial conclusions.
- Personal information should not be collected unless necessary for a clearly stated purpose.
- No public private contact details, participant lists or sensitive location information.
- Do not collect passwords, payment card details or private participant data in GitHub Pages front-end code.
- Do not open accounts, user-generated discussions, built-in registration or user media uploads until the required backend, moderation, privacy and safeguarding arrangements are ready.
- Do not solicit or store personal information from children through the initial static site.
- If features serving minors are later considered, age eligibility, parental consent, event supervision, media consent, reporting and data handling must be assessed for the relevant jurisdictions before launch.
- Privacy dashboard, consent preferences, retention controls and deletion tools are future backend features, not current capabilities.
- Policies drafted with AI are working drafts, not legal advice, legal certification or proof of compliance.

## 9. Financial model

The user selected a diversified long-term revenue model:
- Carefully selected advertising in designated areas.
- Formal sponsorship tiers with public disclosures and editorial-independence rules.
- Reviewed affiliate partnerships in relevant environmental categories.
- One-time and recurring voluntary donations.
- International grants and institutional funding.
- Free basic organization access with optional paid advanced services later.
- Free basic public environmental API access and paid advanced tiers later.
- Documented allocation of revenue across operations, journalism, technology, environmental programs and reserves.
- Occasional public financial updates initially.

Initial implementation is limited to business planning and research. Do not activate payments, sponsorship contracts, affiliate agreements, grants or paid services until an appropriate adult is responsible for the arrangements and eligibility, tax, contractual and platform requirements have been checked. Do not imply donations are tax-deductible unless that status has been established.

## 10. Technical architecture and current hosting

The current public website is a static HTML/CSS/JavaScript project hosted on GitHub Pages.

Suitable for the current hosting:
- Public articles and educational pages.
- Read-only organization and campaign information.
- Public event listings and map discovery.
- Research pages, charts and downloadable files.
- Client-side navigation, filters and search.

Not suitable to implement as production services in static front-end code:
- Secure authentication and private user accounts.
- Private databases and server-side access controls.
- Event registration and participant management.
- Moderation queues and user-generated content.
- Payment processing, paid API keys or private user data.

If these later capabilities become justified, select a managed backend and hosting service separately. Do not select a complex technology stack before the actual requirements, costs and maintenance burden are known. No specific backend vendor has yet been approved.

## 11. Operational model

Initial operating model:
- One administrator coordinates the work.
- Regular scheduled maintenance.
- Best-effort availability; no formal uptime promise.
- Automated error monitoring where a suitable free/low-cost service is available.
- Test changes before publishing.
- Define incident severity and response steps.
- One general support contact initially.
- Automatic regular backups where the selected service supports them; periodically verify that restoration works.
- Select third-party services when needed and review their cost, reliability, privacy and terms before adoption.
- Evaluate quality through performance, reliability, accessibility and user feedback.

As the platform grows, separate technical, editorial, community and operational responsibilities. Do not promise response times or service levels that cannot be maintained.

## 12. Feasibility standard

Every feature and roadmap decision must be classified before implementation:

1. **AI + user:** realistic to build and maintain with AI assistance and the user's own work.
2. **AI + parent/guardian:** feasible with adult involvement for account ownership, permissions, contracts, payments or business decisions.
3. **Later:** technically possible, but defer until there is sufficient experience, audience, budget or infrastructure.
4. **External expertise / review:** do not launch the sensitive or regulated feature without appropriate qualified review or specialist support.

Prefer free or low-cost tools and the simplest implementation that meets the real need. AI can help research, draft, code, test and organize, but it cannot certify legal compliance, guarantee security, verify a scientific claim without checking its sources, or replace responsible human oversight.

### Feasible now with AI + user
- Static website design and implementation.
- Public educational articles and source lists.
- Curated public event listings and a read-only map.
- Public organization profiles based on checked information.
- Static research pages, charts and downloadable datasets.
- Basic search, navigation, SEO and accessibility improvements.
- Draft translations, with review of important content.
- Project documentation, testing checklists and business planning.

### Feasible with parent/guardian involvement
- Appropriate adult-owned accounts and service subscriptions.
- Newsletter-provider setup where required.
- Business registration research and adult-led decisions.
- Contracts, sponsorships, grants, donations, affiliate or payment arrangements where age or legal capacity matters.

### Defer until later
- User accounts, dashboards and profile data.
- Built-in event registration and participant lists.
- User uploads, discussions, messaging and moderation.
- Volunteer matching and personal histories.
- Automated data pipelines and public API services.
- Paid organization tools and commercial API tiers.
- Native mobile application and large-scale multilingual operations.

### External review before launch
- Legal terms and privacy notices for an operating service.
- Collection or processing of children's personal information.
- Payment, donation, tax and contractual arrangements.
- Security review for accounts, databases and registration.
- Safeguarding and moderation procedures for community features involving minors.
- Any claim of formal certification, independent audit or legal compliance.

Where professional review is not currently accessible, defer the affected live feature. Do not treat an AI-generated policy or checklist as a substitute.

## 13. Phased delivery

### Phase 1 — Credible public website
- Professional homepage and clear navigation.
- Existing educational pages.
- Global Cleanup Map and organizer-linked event list.
- Carefully researched organization directory content.
- News and research foundations with no invented placeholder facts.
- Sources, editorial standards and clear descriptions of what is planned versus live.
- Mobile-first layout and accessibility improvements.
- Link, content, browser and manual accessibility testing.

### Phase 2 — Publication and audience
- Publish a consistent, manageable article schedule.
- Add reviewed research records and downloadable datasets.
- Introduce a simple newsletter with suitable adult-supported setup.
- Build selected regional pages and partnerships.
- Improve search visibility and measure useful engagement.

### Phase 3 — Backend foundations
Only after Phase 1 and 2 are stable:
- Compare affordable managed backend options.
- Define data model, roles, access controls and retention.
- Prototype accounts and organization workflows without collecting real sensitive data.
- Conduct privacy, security and safeguarding review before production use.

### Phase 4 — Action network operations
- Organization onboarding and verification.
- Event submission and review.
- External registration links first; built-in registration only when safe and justified.
- Moderation, reporting, notifications and impact reporting.

### Phase 5 — Sustainable business and expansion
- Adult-led review of commercial arrangements.
- Advertising, sponsorships, grants, donations and affiliate relationships.
- Paid services only after clear value and cost analysis.
- API and advanced analytics only when there is demand and capacity.
- Regional and language expansion at a sustainable pace.

Phases are gates, not deadlines. Move forward only when the previous phase is working reliably.

## 14. Current implementation status

The GitHub Pages release is a static front-end foundation. The homepage, read-only cleanup map and event list, education pages, curated news briefs, six public organization preview profiles, four source-linked environmental indicators, 21-item source register, campaign framework, research framework and standards page exist in the repository. The cleanup map contains 39 upcoming event records: 27 have been verified against organizer listings, while 12 remain published with explicit warnings for missing or incomplete details. The map uses solid teardrop SVG pins on both the homepage and Take Action page.

All 11 public pages have been rendered on desktop and iPhone. The homepage, cleanup page and climate page have also passed iPad-width checks. Automated checks found no broken images, horizontal overflow, clipped or overlapping text, or undersized tap targets. Text-contrast findings were corrected in CSS; the final source-page disclaimer override was published after the last screenshot scan and still needs visual confirmation. Local links and same-page fragment targets were statically checked, and the shared JavaScript passed Node syntax validation. These checks do not replace manual keyboard and screen-reader testing, interactive map testing, tablet review of the remaining pages or final verification of the 12 flagged event records.

The following are not currently operational merely because they appear in the architecture:
- Account creation and login.
- Organization registration or verification.
- Contributor submissions and editorial CMS.
- Event submissions, built-in registration or participant management.
- Campaign enrollment and live progress dashboards.
- Newsletter subscriptions.
- Research database and public API.
- Donations, payments, sponsorship sales or paid services.
- Automated legal compliance, moderation or privacy workflows.

The public website and project documentation must keep these distinctions explicit.

## 15. Decision history

Questionnaire 05 — Website Experience, Accessibility & International Reach:
- Visually rich, interactive experience.
- Location-aware homepage content and optional personalization.
- WCAG 2.2 AAA wherever practical.
- Keyboard, screen-reader, resizing, contrast, reduced-motion, caption, transcript and ongoing testing features.
- Mobile-first website; possible app later.
- Browser language suggestions plus manual selector.
- Regional pages and locally relevant information.
- Integrated navigation, search, filters and related content.
- No dedicated slow-connection measures initially.
- Changes when necessary.

Questionnaire 06 — Platform Operations & Quality Assurance:
- Scheduled maintenance.
- Best-effort availability, no formal uptime target.
- Automated error monitoring.
- Test changes before publishing.
- Incident severity levels and response procedures.
- One general contact email.
- Automatic regular backups.
- One administrator initially.
- Choose third-party services when needed.
- Evaluate performance, reliability, accessibility and user feedback.

Questionnaire 07 — Legal Framework, Privacy & User Protection:
- International privacy framework adapted to applicable regional laws.
- Strict data minimization and purpose-specific collection.
- Privacy dashboard with access, correction, download and deletion options as a future capability.
- Age eligibility based on applicable country laws.
- Strong participant protections, especially for minors and sensitive location data.
- Complete media-consent process for future uploads.
- Privacy-first cookies and limited tracking.
- Separate legal policies with version histories.
- Structured privacy/safety reporting and escalation.
- Documented compliance program with regional assessments.

Questionnaire 08 — Funding, Revenue & Financial Sustainability:
- Diversified revenue sources.
- Carefully selected advertising in designated areas.
- Formal sponsorship tiers and editorial independence.
- Reviewed affiliate partnerships.
- One-time and recurring voluntary donations.
- International grants and institutional funding.
- Free basic organization access and optional paid advanced services.
- Free basic API tier and paid advanced tiers as a later service.
- Documented revenue allocation.
- Occasional public financial updates initially.

Questionnaire 09 — Marketing, Growth & International Audience Development is awaiting the user's answers. Its answers must be checked against the feasibility standard before being adopted as launch commitments.

# Plastic Has a Cost — Master Platform Architecture

Updated: 20 December 2026

## Product direction
Plastic Has a Cost is planned as an international environmental publication and action network. Plastic pollution remains central, with connected coverage of ocean conservation, wildlife and biodiversity, climate change, waste management and sustainable living. The platform's two ambitions are environmental impact and a sustainable professional media business.

## Brand and experience
- Brand palette: deep navy #082B45, ocean blue #087EAA, turquoise #28B8B0, ice white #F1F8FA.
- Modern sans-serif typography, ocean and wildlife photography, clean editorial layouts.
- Main navigation: Home; News; The Issue; Take Action; Sustainable Living; Data & Research.
- Homepage journey: discover → participate → connect → learn → stay informed.
- Global Cleanup Map sits directly below the emotional, action-oriented homepage hero.
- Responsive mobile-first implementation and accessibility testing are product requirements. Detailed accessibility targets and localization rollout remain subject to the next experience questionnaire.

## Publication
- Curated international news summaries with original publisher, author/date where available, and source link; distinguish summaries from original reporting.
- Original journalism: investigations, interviews, explainers, local reporting and solutions-focused features.
- Central editorial team controls review, fact-checking, corrections and final publication decisions.
- International contributor network includes journalists, researchers, academics, students and experienced science writers.
- Contributor submissions follow submit → review → edit/fact-check → publish; no automatic publishing.
- Public contributor profiles and role labels: Editorial Team, Verified Contributor, Guest Contributor.
- Weekly Environmental Briefing and Monthly Deep Dive newsletters are planned; subscription preferences will be user-controlled.
- Editorial corrections policy, public revision history and transparent explanations.

## Action network
- Global Cleanup Map: filters for geography, date, event type, organizer verification and registration.
- Pin tiers: red within 7 days; yellow 8–30 days; green 31 days to 4 months. Events beyond four months excluded by default.
- Event pages: title, image, date/time/timezone, location/map, organizer and verification, description, age/accessibility requirements, registration, participant count, discussion and updates.
- Registration supports external organizer links and later built-in registration for approved organizations.
- Capacity, waitlists, reminder timing and cancellation rules are organizer-controlled, with essential event changes sent to registrants.
- Event impact reporting: standard summary for all events; optional detailed report with units, methodology, volunteer hours and permissioned photos. Estimates are distinguished from measured values.
- Community interaction is event-focused: Q&A, volunteer coordination, organizer announcements and post-event experiences. No general social feed initially.

## Organizations, accounts and campaigns
- Organization types: nonprofit/NGO; educational institution; other organization.
- Verification states: Unverified; Verified Organization; Verified Event. Organization verification does not automatically verify each event.
- One account system with role-based permissions for individual, organization, contributor and admin roles; one person may hold multiple roles.
- Individual features planned: profile, saved events, followed organizations, campaign membership, volunteer history, achievements and notifications.
- Organization features planned: profile, verification, event/campaign management, volunteer communication and impact reporting.
- Campaigns can be organization-led or platform-led, surfaced in a dedicated Campaign Center and throughout relevant pages.
- Campaign progress separates targets from actuals, estimates from measured values, and reviewed reports from unreviewed submissions.
- Volunteer matching supports manual discovery and optional personalized recommendations. Organizer-confirmed hours remain distinct from self-reported hours.

## Data & Research
- Accessible research library plus advanced database.
- Data catalogue covers ocean, wildlife/biodiversity and additional environmental categories as reliable data becomes available.
- Records carry source classification, methods, geography, date, unit, context, limitations and revision history.
- Conflicting figures receive source assessment and an explanation appropriate to the evidence.
- Visitor correction suggestions require evidence and formal editorial review.
- Downloads planned in CSV and Excel formats.
- Public API planned with documentation, versioning, free/paid tiers, usage limits and developer resources.

## Governance and trust
- Structured leadership with defined departments and responsibilities.
- Public advisory board: scientists/researchers, journalists, NGOs and policy experts.
- Organization verification criteria vary by organization type; contributor qualification checks vary by contributor role.
- Public corrections policy and revision history.
- Community moderation progressively adds dedicated moderators, reporting, spam detection and appeals.
- Privacy by design: data minimization, user controls, transparent retention and security.
- Distinct appeal processes for accounts, verification and editorial decisions.
- Contributors, editors and partners disclose relevant conflicts of interest.
- Work toward recognized external standards and independent audits as the platform matures.

## Technical architecture
- Hybrid approach: established services where practical; custom systems for core platform workflows.
- CMS first, gradually evolving toward advanced editorial tooling.
- Established authentication foundation with custom role-based permissions.
- Central relational database with modular domain boundaries.
- Managed cloud hosting designed to scale.
- Map service connected to event records.
- Unified search across articles, research, organizations, campaigns and events.
- Documented, versioned API with free and paid tiers.
- Automated backups, monitoring, access controls and tested disaster recovery.
- Phased development with testing at each stage.

## Current implementation boundary
The current public site is deployed as a static GitHub Pages website. Static HTML/CSS/JavaScript can provide navigation, content pages and a read-only map experience, but cannot safely provide production authentication, private account data, registration processing, moderation queues, database writes, paid API keys or payments. Those features require separately configured backend services, privacy/security review and operational ownership. The current release must label planned features honestly and must not simulate live account or payment functionality.

## Phased delivery
1. Public information architecture, homepage, responsive navigation, existing educational pages, map discovery and clear standards.
2. CMS/editorial workflow, contributor submissions, structured news and research records.
3. Secure identity, role-based accounts, organization onboarding and verification.
4. Event records, organizer dashboard, registration, notifications, moderation and impact reporting.
5. Campaign Center, volunteer matching, analytics, API tiers and multilingual expansion.
6. External standards, audits, operational monitoring and international scaling.

## Decisions still open
Questionnaire 05 (website experience, accessibility and international reach) has not yet been answered. Do not treat its recommendations as user-approved decisions.

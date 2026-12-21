# Plastic Has a Cost

An evolving international environmental publication and community action platform. The current GitHub Pages release is a static front-end foundation; secure account, database, CMS, registration, moderation and API capabilities are planned for later backend phases.

## Public website
- `index.html` — homepage and Global Cleanup Map
- `problem.html`, `wildlife.html`, `climate.html` — issue education
- `solutions.html` — practical actions and existing cleanup event records
- `sources.html` — sources and references
- `news.html` — publication overview
- `organizations.html` — organization directory framework
- `campaigns.html` — Campaign Center framework
- `research.html` — research and data framework
- `standards.html` — governance, editorial, verification and privacy principles
- `styles.css`, `platform.css`, `script.js` — site styling and shared interactions

## Global Cleanup Map
The homepage map reads the existing event records from the Take Action page, filters upcoming events, and links directly to organizer pages. Red pins indicate events within 7 days, yellow 8–30 days, and green 31 days to 4 months. Confirm dates, availability, meeting points and participation requirements with organizers.

## Development limitations
GitHub Pages serves static files. It does not provide a secure backend or database. Do not collect passwords, private participant information or payment details in front-end code. Production accounts, event registration, organization verification, CMS workflows and API access require separately deployed backend services.

## Architecture
See [PLATFORM_ARCHITECTURE.md](PLATFORM_ARCHITECTURE.md) for the adopted product, governance, data and technical architecture.

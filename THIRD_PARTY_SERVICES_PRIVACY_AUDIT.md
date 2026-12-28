# Third-Party Services and Image Privacy Audit

Audit date: 27 December 2026  
Repository: `martingersch10-cmyk/plastic-has-a-cost.` — branch `main`  
Scope: source-level review of public HTML, shared JavaScript/CSS, map configuration, image references and current hosting choices. This is an operational privacy inventory, not legal advice or a determination of compliance in any jurisdiction.

## Executive summary

- Nine distinct embedded image files were copied into `assets/images/`, optimized, and the public HTML references were changed to local project paths. The pages no longer need to request those image files directly from `images.unsplash.com`, `upload.wikimedia.org` or `thumb.wikimedia.org`.
- Leaflet and Leaflet.markercluster are already self-hosted under `assets/vendor/`; no Leaflet or MarkerCluster CDN request is needed.
- The interactive cleanup maps still request raster map tiles from `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. These are external requests initiated by each visitor's browser when map tiles are needed.
- The site is hosted on GitHub Pages. GitHub explicitly states that when a GitHub Pages site is visited, the visitor's IP address is logged and stored for security purposes, whether or not the visitor is signed in. GitHub's General Privacy Statement also describes collection of service-usage and website-usage information. This is a provider-side collection; it is not an analytics script operated by this project. See https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages and https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement.
- Source inspection found no analytics, advertising, tag-manager, visitor-account or form-submission scripts in the inspected pages. No cookie-writing or browser-storage code was identified in the previous source audit. This does not prove that the hosting provider or browser itself never uses cookies or logs.

## Current embedded third-party services

### 1. OpenStreetMap standard raster tile service — remains active

Configured tile endpoint: `https://tile.openstreetmap.org/{z}/{x}/{y}.png`.

When a visitor opens or moves/zooms a map, the browser requests the tiles needed for the visible map area. The tile service can receive the visitor's IP address, browser User-Agent and HTTP Referer, along with the requested tile coordinates and ordinary request metadata. Tile coordinates reveal which map areas were viewed; depending on zoom, they can be geographically specific. The OpenStreetMap Foundation states that request-related data such as IP addresses and request details are processed for tile services and that aggregated/anonymized tile-usage information is published.

The OSM standard tile service is donation-funded, best-effort and subject to a usage policy. Requirements include correct HTTPS endpoint, visible OpenStreetMap attribution, a valid browser Referer, normal caching and no bulk tile scraping or prefetching. Do not proxy, bulk-download or self-host a copy of the public tile cache as a privacy workaround.

Privacy impact: **moderate and unavoidable while this hosted tile layer is enabled**. A visitor's browser contacts OSM directly; this project does not receive the tile requests on OSM's behalf.

Potential later options: retain OSM tiles with clear disclosure; evaluate a suitable third-party tile provider with its own privacy terms and usage limits; or investigate a properly operated self-hosted map-tile stack only if traffic, licensing, storage, operations and cost justify it. No tile-provider change is made in this pass.

Official references:
- https://operations.osmfoundation.org/policies/tiles/
- https://osmfoundation.org/wiki/Privacy_Policy
- https://osmfoundation.org/wiki/Services_and_tile_users_privacy_FAQ

### 2. Embedded editorial images — local hosting completed

Nine unique images are now served from the project's own GitHub Pages origin under `assets/images/`. This removes the direct browser image requests to Unsplash and Wikimedia for these nine files. The source attribution and licensing records remain in `IMAGE_CREDITS.md`; hosting a copy locally does not change the license or eliminate attribution duties.

The four Unsplash source-page URLs and photographer names remain unverified. Unsplash's general license permits downloading, copying, modifying and distributing images, including commercial use, without mandatory attribution. The project retains the original Unsplash image IDs as provenance and does not invent photographer names. The general license does not resolve separate rights that may exist in recognizable people, brands, artwork or private property depicted in a photograph; no specific release audit is claimed.

References:
- https://unsplash.com/license
- https://unsplash.com/terms
- https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en

### 3. Locally hosted map libraries

Leaflet 1.9.4 and Leaflet.markercluster 1.5.3, their CSS, marker images and license files are stored under `assets/vendor/`. These libraries do not need a third-party CDN request. The map's tile imagery is still supplied by OpenStreetMap as described above.

### 4. External links

Links to research papers, organizer pages, source-image records and license pages are ordinary outbound links. A browser contacts the destination only when a visitor follows a link (or when a page explicitly embeds a remote resource). The source audit distinguished those links from embedded image/tile requests. External destinations have their own privacy policies.

## What this site does and does not claim

- The project does not currently operate visitor accounts, newsletter sign-ups, comment forms, advertising tags or analytics scripts in the inspected source.
- The project does not intentionally send a visitor's map search text to an analytics service; search is client-side.
- The project does not claim that no personal data is processed. GitHub Pages logs and stores visitor IP addresses for security purposes; OpenStreetMap receives ordinary tile-request information as described above.
- This audit does not establish GitHub's exact log-retention periods, the legal roles of each provider, international transfer details for every request, or compliance with GDPR, CCPA/CPRA, COPPA or other privacy laws.
- A final public privacy notice still needs responsible adult review and confirmation against the live deployed site and the providers' current terms.

## Follow-up actions

- [x] Inventory all embedded image URLs in the inspected public HTML.
- [x] Copy the nine unique image files into the project and replace remote image references with local paths.
- [x] Preserve Wikimedia source/license credits and Unsplash image IDs.
- [x] Confirm Leaflet and MarkerCluster are locally hosted.
- [x] Identify the exact OSM tile endpoint and document its data/privacy implications.
- [ ] Run a live browser network-request audit after deployment to confirm that no embedded Unsplash/Wikimedia image requests remain and to identify any unanticipated third-party requests.
- [ ] Review GitHub Pages privacy/logging documentation and current OSMF privacy terms with a responsible adult before finalizing the public privacy notice.
- [ ] Decide whether to retain OSM standard tiles or evaluate a different provider; do not change providers without reviewing privacy, terms, reliability, attribution and cost.
- [ ] Obtain adult review of the final public privacy notice before publishing it.

Last source review: 27 December 2026.


## Follow-up: live browser audit and performance remediation — 27 December 2026

A read-only Chromium/Playwright audit was supplied as `Plastic_Has_a_Cost_Network_Evidence.zip`. It sampled nine root pages, repeat and throttled homepage loads, and map/search/article interactions. The report recorded 306 successful HTTP 200 responses, 42 canceled map tile requests, no uncanceled main-page HTTP errors, no uncaught JavaScript errors, and no broken loaded images in the sampled runs. One interaction reproduced a 404 from the Global Cleanup Map navigation link on the Microplastics article: the shared link resolved to `/articles/index.html#global-cleanup-map`.

The audit also found that the homepage hero still requested the Unsplash image directly, despite the earlier local-hosting work on the nine editorial image files. The hero has now been assigned responsive, locally hosted WebP crops derived from the same recorded Unsplash image ID. The News and Data & Research cards now reference locally hosted WebP derivatives of their existing five JPG source images. Source records and licensing notes remain in `IMAGE_CREDITS.md`.

The following source changes have been prepared in response to the audit: (1) correct the shared map link using the calculated site root; (2) load the 14-page search index only when a visitor enters a query of at least two characters; (3) set the map's event bounds before attaching the OpenStreetMap tile layer; (4) use responsive local WebP hero images and WebP card images. These changes are source-level changes and require a successful Pages deployment plus a repeat live browser audit before they can be considered verified in production.

The audit's performance values are single-run lab observations from cloud Chromium with a trusted network proxy, not real-user measurements or a full accessibility/cross-browser audit. No conclusion about legal compliance is made.

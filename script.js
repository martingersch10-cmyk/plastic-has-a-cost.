(() => {
  const siteRoot = window.location.pathname.includes('/articles/') ? '../' : '';
  const navMarkup = `
    <a aria-label="Plastic Has a Cost home" class="brand" href="${siteRoot}index.html"><span aria-hidden="true" class="brand-mark">P<span>·</span></span><span>PLASTIC <b>HAS A COST</b></span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation">Menu</button>
    <nav class="nav" id="primary-nav" aria-label="Main navigation">
      <a href="${siteRoot}index.html">Home</a>
      <a href="${siteRoot}news.html">News</a>
      <details><summary>The Issue ▾</summary><div class="nav-dropdown"><a href="${siteRoot}problem.html">Plastic Pollution</a><a href="${siteRoot}wildlife.html">Wildlife & Biodiversity</a><a href="${siteRoot}climate.html">Climate Change</a></div></details>
      <details><summary>Take Action ▾</summary><div class="nav-dropdown"><a href="${siteRoot}index.html#global-cleanup-map">Global Cleanup Map</a><a href="${siteRoot}organizations.html">Organizations</a><a href="${siteRoot}solutions.html">Practical Actions</a></div></details>
      <a href="${siteRoot}solutions.html">Sustainable Living</a>
      <a href="${siteRoot}research.html">Data & Research</a>
      <button class="nav-search-button" type="button" aria-expanded="false" aria-label="Search the website">Search</button>
      <div class="nav-search" role="search"><label class="sr-only" for="site-search-input">Search Plastic Has a Cost</label><input id="site-search-input" type="search" placeholder="Search articles, topics and resources"><div class="search-results" aria-live="polite"></div></div>
    </nav>`;
  function initHeader() {
    const header = document.querySelector('header.site-header');
    if (!header) return;
    header.innerHTML = navMarkup;
    const toggle = header.querySelector('.menu-toggle');
    const nav = header.querySelector('.nav');
    function setMobileNavOpen(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? 'Close' : 'Menu';
    }
    toggle.addEventListener('click', () => setMobileNavOpen(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMobileNavOpen(false)));
    const searchButton = header.querySelector('.nav-search-button');
    const searchPanel = header.querySelector('.nav-search');
    const searchInput = header.querySelector('#site-search-input');
    const searchResults = header.querySelector('.search-results');
    function setSearchOpen(open) {
      searchPanel.classList.toggle('open', open);
      searchButton.setAttribute('aria-expanded', String(open));
      if (open) searchInput.focus();
    }
    searchButton.addEventListener('click', () => setSearchOpen(!searchPanel.classList.contains('open')));
    header.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (searchPanel.classList.contains('open')) {
        setSearchOpen(false);
        searchButton.focus();
      }
      if (nav.classList.contains('open')) {
        setMobileNavOpen(false);
        toggle.focus();
      }
    });
    const pages = [
      ['Home',siteRoot+'index.html'],['News',siteRoot+'news.html'],['Plastic Pollution',siteRoot+'problem.html'],
      ['Wildlife & Biodiversity',siteRoot+'wildlife.html'],['Climate Change',siteRoot+'climate.html'],
      ['Sustainable Living & Take Action',siteRoot+'solutions.html'],['Organizations',siteRoot+'organizations.html'],
      ['Data & Research',siteRoot+'research.html'],['Standards & Privacy',siteRoot+'standards.html'],
      ['Plastic Pollution in Our Oceans',siteRoot+'articles/ocean-plastic.html'],
      ['How Plastic Affects Marine Wildlife',siteRoot+'articles/marine-wildlife.html'],
      ['The Hidden Problem of Microplastics',siteRoot+'articles/microplastics.html'],
      ['Ghost Nets and Lost Fishing Gear',siteRoot+'articles/ghost-gear.html'],
      ['Solutions to Ocean Plastic Pollution',siteRoot+'articles/ocean-plastic-solutions.html']
    ];
    let index = [];
    let searchIndexReady = false;
    function renderSearchResults() {
      const q = searchInput.value.trim().toLowerCase();
      searchResults.replaceChildren();
      if (q.length < 2) return;
      const results = [];
      index.forEach(item => {
        if (item.isArticle) {
          const matchingBlocks = item.blocks.filter(block => block.text.includes(q));
          matchingBlocks.forEach(block => results.push({label:item.label,url:item.url+'#search-hit-'+block.position,excerpt:block.text}));
          if (!matchingBlocks.length && item.label.toLowerCase().includes(q)) results.push({label:item.label,url:item.url,excerpt:''});
        } else if (item.label.toLowerCase().includes(q) || item.text.includes(q)) {
          results.push({label:item.label,url:item.url,excerpt:item.text});
        }
      });
      if (!results.length) {
        const p=document.createElement('p');
        p.textContent=searchIndexReady?'No matching pages or passages found.':'Searching…';
        searchResults.append(p);
        return;
      }
      results.slice(0,7).forEach(result => {
        const a=document.createElement('a');
        a.href=result.url;
        const excerpt=result.excerpt ? result.excerpt.replace(/\\s+/g,' ').trim() : '';
        const qIndex=excerpt.toLowerCase().indexOf(q);
        const snippet=excerpt && qIndex>=0
          ? (qIndex>65?'…':'')+excerpt.slice(Math.max(0,qIndex-65),Math.min(excerpt.length,qIndex+q.length+105))+(qIndex+q.length+105<excerpt.length?'…':'')
          : excerpt.slice(0,150);
        a.textContent=result.label+(snippet?' — '+snippet:'');
        searchResults.append(a);
      });
    }
    let searchIndexPromise = null;
    function loadSearchIndex() {
      if (searchIndexPromise) return searchIndexPromise;
      searchIndexPromise = Promise.all(pages.map(async ([label,url]) => {
        try {
          const response = await fetch(url);
          if (!response.ok) return null;
          const html = await response.text();
          const doc = new DOMParser().parseFromString(html,'text/html');
          const isArticle = url.includes('/articles/');
          const blocks = isArticle
            ? [...doc.querySelectorAll('.article-body section p, .article-body section h2, .article-body section h3, .article-body section li')]
                .map((node,position) => ({position,text:(node.innerText||node.textContent||'').replace(/\\s+/g,' ').trim().toLowerCase()}))
                .filter(block => block.text)
            : [];
          return {label,url,text:(doc.body?.innerText || doc.body?.textContent || '').toLowerCase(),isArticle,blocks};
        } catch { return null; }
      })).then(items => {
        index = items.filter(Boolean);
        searchIndexReady = true;
        renderSearchResults();
      }).catch(() => {
        searchIndexReady = true;
        renderSearchResults();
      });
      return searchIndexPromise;
    }
    searchInput.addEventListener('input', () => {
      if (searchInput.value.trim().length >= 2) loadSearchIndex();
      renderSearchResults();
    });
    header.querySelectorAll('details').forEach(details => details.addEventListener('toggle', () => {
      if (details.open) header.querySelectorAll('details').forEach(other => { if (other !== details) other.open = false; });
    }));
  }
  function initSearchTarget() {
    const match = window.location.hash.match(/^#search-hit-(\\d+)$/);
    if (!match) return;
    const blocks = [...document.querySelectorAll('.article-body section p, .article-body section h2, .article-body section h3, .article-body section li')];
    const target = blocks[Number(match[1])];
    if (!target) return;
    target.id = match[0].slice(1);
    target.tabIndex = -1;
    target.style.scrollMarginTop = '120px';
    target.style.backgroundColor = '#fff4c2';
    target.style.outline = '2px solid #d5ad42';
    target.style.outlineOffset = '4px';
    target.scrollIntoView({behavior:'auto',block:'center'});
    target.focus({preventScroll:true});
  }
  function addPlatformStylesheet() {
    if (document.querySelector('link[href="platform.css"]')) return;
    const link=document.createElement('link'); link.rel='stylesheet'; link.href=siteRoot+'platform.css'; document.head.append(link);
  }
  function dateOffset(date) {
    const today=new Date(); today.setHours(0,0,0,0);
    const target=new Date(date+'T12:00:00'); target.setHours(0,0,0,0);
    return Math.round((target-today)/86400000);
  }
  function tier(offset) { return offset <= 7 ? 'red' : offset <= 30 ? 'yellow' : 'green'; }
  function formatDate(date) { return new Date(date+'T12:00:00').toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'}); }
  async function initMap() {
    const mapEl=document.getElementById('global-map') || document.getElementById('cleanup-map-view');
    if (!mapEl) return;
    const list=document.getElementById('map-event-list') || document.getElementById('cleanup-list');
    const count=document.getElementById('map-result-count');
    const range=document.getElementById('map-range') || document.getElementById('cleanup-range');
    const type=document.getElementById('map-type') || document.getElementById('cleanup-type');
    const country=document.getElementById('map-country') || document.getElementById('cleanup-country');
    try {
      if (!list || !range || !type || !country) throw new Error('Cleanup map controls are missing from this page');
      const response=await fetch(siteRoot+'solutions.html');
      if (!response.ok) throw new Error('Could not load event data');
      const html=await response.text();
      const match=html.match(/const cleanupEvents = (\[[\s\S]*?\]);/);
      if (!match) throw new Error('Event data not found');
      const events=JSON.parse(match[1]);
      const countries=[...new Set(events.map(e=>e.country))].sort();
      countries.forEach(name=>{const o=document.createElement('option');o.value=name;o.textContent=name;country.append(o);});
      // Remove the static loading message once event data has loaded and map setup is beginning.
      mapEl.querySelectorAll('.map-loading, #map-fallback').forEach(node=>node.remove());
      const map=window.L ? L.map(mapEl,{scrollWheelZoom:false,maxZoom:18}) : null;
      const tileLayer=map ? L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap contributors'}) : null;
      const markerLayer=map ? (typeof L.markerClusterGroup==='function' ? L.markerClusterGroup({showCoverageOnHover:false,zoomToBoundsOnClick:false,spiderfyOnMaxZoom:false,maxClusterRadius:48,iconCreateFunction:cluster=>L.divIcon({html:`<span class=\"cleanup-cluster-count\">${cluster.getChildCount()>99?'99+':cluster.getChildCount()}</span>`,className:'cleanup-cluster-icon',iconSize:L.point(42,42)})}).addTo(map) : L.layerGroup().addTo(map)) : null;
      function showSameLocationEventsPopup(cluster,events){const sorted=[...events].sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.name).localeCompare(String(b.name)));const box=document.createElement('div');const heading=document.createElement('strong');heading.textContent='Events at this location';box.append(heading);const list=document.createElement('ol');list.style.paddingLeft='20px';list.style.margin='8px 0 0';for(const event of sorted){const item=document.createElement('li');item.style.marginBottom='10px';const name=document.createElement('strong');name.textContent=event.name;const date=document.createElement('p');date.textContent=`${formatDate(event.date)} · ${event.time||''}`;const place=document.createElement('p');place.textContent=[event.city,event.country].filter(Boolean).join(', ');item.append(name,date,place);if(event.org){const org=document.createElement('p');org.textContent=event.org;item.append(org);}const link=document.createElement('a');link.href=event.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Event details / registration';item.append(link);list.append(item);}box.append(list);L.popup({maxWidth:300,maxHeight:360}).setLatLng(cluster.getLatLng()).setContent(box).openOn(map);}function handleCleanupClusterClick(cluster,selector,scrollTarget){const events=cluster.getAllChildMarkers().map(m=>m.options.cleanupEvent).filter(Boolean);const coords=events.map(e=>[Number(e.lat),Number(e.lon)]);const same=coords.length>1&&coords.every(c=>c[0]===coords[0][0]&&c[1]===coords[0][1]);if(same){showSameLocationEventsPopup(cluster,events);return;}cluster.zoomToBounds();}
if(markerLayer&&typeof markerLayer.on==='function'&&typeof L.markerClusterGroup==='function'){markerLayer.on('clusterclick',event=>handleCleanupClusterClick(event.layer,'.map-event','#map-event-list'));}

      function render() {
        list.replaceChildren(); if(markerLayer) markerLayer.clearLayers();
        const max=Number(range.value);
        const visible=events.filter(e=>{
          const days=dateOffset(e.date);
          const kindOK=type.value==='all'||(type.value==='beach'&&/beach/i.test(e.kind))||(type.value==='river'&&/(river|creek)/i.test(e.kind))||(type.value==='park'&&/park/i.test(e.kind))||(type.value==='city'&&/(city|town|neighborhood)/i.test(e.kind));
          return days>=0&&days<=max&&kindOK&&(country.value==='all'||e.country===country.value);
        }).sort((a,b)=>a.date.localeCompare(b.date)||a.city.localeCompare(b.city));
        if (count) count.textContent=visible.length+' listed';
        const bounds=[];
        visible.forEach(event=>{
          const days=dateOffset(event.date),color=tier(days);
          const article=document.createElement('article'); article.className='map-event'; article.dataset.lat=String(event.lat); article.dataset.lon=String(event.lon); article.dataset.eventDate=String(event.date);
          const status=document.createElement('div'); status.className='event-date-tier'; status.style.color=color==='red'?'#b63838':color==='yellow'?'#9b7410':'#238451'; status.textContent=color==='red'?'WITHIN 7 DAYS':color==='yellow'?'WITHIN 30 DAYS':'WITHIN 4 MONTHS';
          const h=document.createElement('h3'); h.textContent=event.name;
          const date=document.createElement('p'); date.textContent=formatDate(event.date)+' · '+event.time;
          const place=document.createElement('p'); place.textContent=event.city+', '+event.country;
          const org=document.createElement('p'); org.textContent=event.org;
          const a=document.createElement('a'); a.href=event.url; a.target='_blank'; a.rel='noopener noreferrer'; a.textContent='Organizer details / registration';
          article.append(status,h,date,place,org); if(event.note){const note=document.createElement('p');note.textContent=event.note;article.append(note);} article.append(a); list.append(article);
          if(map) {
            const pinTier=color==='red'?'red':color==='yellow'?'yellow':'green'; const pinIcon=L.divIcon({className:'cleanup-pin-wrap',html:`<span class="cleanup-pin ${pinTier}\" style=\"display:block;width:24px;height:33px;border:0;border-radius:0;box-shadow:none;background:transparent\""><svg viewBox="0 0 32 44" aria-hidden="true" focusable="false"><path class="cleanup-pin-shape" d="M16 1C7.72 1 1 7.72 1 16c0 11.1 15 27 15 27s15-15.9 15-27C31 7.72 24.28 1 16 1Z"/></svg></span>`,iconSize:[24,33],iconAnchor:[12,32],popupAnchor:[0,-29]}); const marker=L.marker([event.lat,event.lon],{icon:pinIcon,draggable:false});marker.options.cleanupEvent=event;marker.addTo(markerLayer);
            const popup=document.createElement('div'); const strong=document.createElement('strong');strong.textContent=event.name;const p=document.createElement('p');p.textContent=formatDate(event.date)+' · '+event.time;const loc=document.createElement('p');loc.textContent=event.city+', '+event.country;const link=document.createElement('a');link.href=event.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Organizer details / registration';popup.append(strong,p,loc,link);marker.bindPopup(popup);bounds.push([event.lat,event.lon]);
          }
        });
        if (!visible.length) {const p=document.createElement('p');p.textContent='No upcoming listings match these filters. Try a longer time period.';list.append(p);}
        if(map&&bounds.length) map.fitBounds(bounds,{padding:[24,24],maxZoom:5});
        if(!map) mapEl.innerHTML='<p class="map-loading">The interactive map could not load. You can still browse the event list.</p>';
      }
      [range,type,country].forEach(el=>el.addEventListener('change',render));
      render();
      // Set the final event bounds before requesting OpenStreetMap tiles.
      if (map && tileLayer) {
        // No matching events: initialize a world view before adding the tiles.
        if (!list.querySelector('.map-event')) map.setView([22,0],2);
        tileLayer.addTo(map);
      }
    } catch (error) {
      mapEl.innerHTML='<p class="map-loading">The event map is temporarily unavailable. Please use the <a href="'+siteRoot+'solutions.html">cleanup event listings</a>.</p>';
      if (list) list.innerHTML='<p>Event listings are temporarily unavailable. Please reload the page or visit the Take Action page.</p>';
      if (count) count.textContent='Unavailable';
    }
  }
  document.addEventListener('DOMContentLoaded',()=>{addPlatformStylesheet();initHeader();initMap();initSearchTarget();});
})();
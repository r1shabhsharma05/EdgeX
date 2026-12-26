// @ts-nocheck
// Interaction behaviour converted from the supplied design, unchanged.
import { attachChartHover, attachSegmentHover, hideChartTooltip, segmentHtml, showChartTooltip } from '../../lib/chart-hover';
export function initOverview(): void {

      // 1. Render geographically accurate Natural Earth 1:50m world map via d3-geo
      (function renderGeoWorldMap() {
        if (typeof d3 === 'undefined' || typeof topojson === 'undefined' || !window.__NE_COUNTRIES_50M__) return;

        var countriesLayer = document.getElementById('map-countries-layer');
        var landClip = document.getElementById('land-clip');
        var gridLayer = document.getElementById('map-grid-layer');
        var routesLayer = document.getElementById('map-routes-layer');
        var secPopsLayer = document.getElementById('secondary-pops');
        var hubsLayer = document.getElementById('primary-hubs');
        if (!countriesLayer || !landClip) return;

        var svgNS = 'http://www.w3.org/2000/svg';
        var rawGeo = topojson.feature(window.__NE_COUNTRIES_50M__, window.__NE_COUNTRIES_50M__.objects.countries);
        var geoCountries = {
          type: 'FeatureCollection',
          features: rawGeo.features.filter(function (f) { return f.id !== '010'; }) // Exclude Antarctica
        };

        var projection = d3.geoNaturalEarth1().fitExtent([[14, 12], [826, 368]], geoCountries);
        var pathGen = d3.geoPath(projection);

        // Layer 1: Geographic Lat/Lon Graticule
        if (gridLayer) {
          var gratPath = document.createElementNS(svgNS, 'path');
          gratPath.setAttribute('d', pathGen(d3.geoGraticule10()) || '');
          gridLayer.appendChild(gratPath);
        }

        // Layer 2 & 3: Country Outlines + Land ClipPath for Dots Texture
        var countryFrag = document.createDocumentFragment();
        var clipFrag = document.createDocumentFragment();
        for (var i = 0; i < geoCountries.features.length; i++) {
          var d = pathGen(geoCountries.features[i]);
          if (!d) continue;

          var cPath = document.createElementNS(svgNS, 'path');
          cPath.setAttribute('d', d);
          cPath.setAttribute('fill', '#101826');
          cPath.setAttribute('stroke', '#2A364B');
          cPath.setAttribute('stroke-width', '0.55');
          cPath.setAttribute('vector-effect', 'non-scaling-stroke');
          countryFrag.appendChild(cPath);

          var clipPathEl = document.createElementNS(svgNS, 'path');
          clipPathEl.setAttribute('d', d);
          clipFrag.appendChild(clipPathEl);
        }
        countriesLayer.appendChild(countryFrag);
        landClip.appendChild(clipFrag);

        // Real Geographic PoP Coordinates [lon, lat]
        var primaryHubs = [
          { id: 'usa', calloutId: 'hub-callout-usa', lon: -77.49, lat: 39.04, name: 'Virginia · US East', code: 'IAD', status: 'High load', latency: '88ms', traffic: '442K req', errors: '0.18%', kind: 'radar' },
          { id: 'eu',  calloutId: 'hub-callout-eu',  lon: 8.68,   lat: 50.11, name: 'Frankfurt · Europe', code: 'FRA', status: 'Healthy',   latency: '41ms', traffic: '312K req', errors: '0.02%', kind: 'pin' },
          { id: 'in',  calloutId: 'hub-callout-in',  lon: 72.88,  lat: 19.08, name: 'Mumbai · India',     code: 'BOM', status: 'Healthy',   latency: '12ms', traffic: '486K req', errors: '0.01%', kind: 'pin' }
        ];

        var secondaryPops = [
          { lon: -121.89, lat: 37.34,  name: 'San Jose · US West',    code: 'SJC', status: 'Healthy', latency: '34ms', traffic: '198K req', errors: '0.02%', color: 'orange' },
          { lon: -79.38,  lat: 43.65,  name: 'Toronto · Canada',      code: 'YYZ', status: 'Healthy', latency: '39ms', traffic: '94K req',  errors: '0.01%', color: 'green' },
          { lon: -99.13,  lat: 19.43,  name: 'Mexico City · Mexico',  code: 'MEX', status: 'Healthy', latency: '52ms', traffic: '68K req',  errors: '0.02%', color: 'orange' },
          { lon: -46.63,  lat: -23.55, name: 'Sao Paulo · Brazil',    code: 'GRU', status: 'Healthy', latency: '64ms', traffic: '86K req',  errors: '0.03%', color: 'orange' },
          { lon: -0.13,   lat: 51.51,  name: 'London · UK',           code: 'LHR', status: 'Healthy', latency: '28ms', traffic: '164K req', errors: '0.01%', color: 'green' },
          { lon: -3.70,   lat: 40.42,  name: 'Madrid · Spain',        code: 'MAD', status: 'Healthy', latency: '36ms', traffic: '78K req',  errors: '0.01%', color: 'green' },
          { lon: 28.04,   lat: -26.20, name: 'Johannesburg · SA',     code: 'JNB', status: 'Healthy', latency: '72ms', traffic: '54K req',  errors: '0.02%', color: 'orange' },
          { lon: 55.27,   lat: 25.20,  name: 'Dubai · Middle East',   code: 'DXB', status: 'Healthy', latency: '38ms', traffic: '112K req', errors: '0.02%', color: 'orange' },
          { lon: 103.82,  lat: 1.35,   name: 'Singapore · APAC',      code: 'SIN', status: 'Healthy', latency: '24ms', traffic: '148K req', errors: '0.01%', color: 'green' },
          { lon: 114.17,  lat: 22.32,  name: 'Hong Kong · APAC',      code: 'HKG', status: 'Healthy', latency: '29ms', traffic: '122K req', errors: '0.01%', color: 'green' },
          { lon: 139.69,  lat: 35.69,  name: 'Tokyo · Japan',         code: 'NRT', status: 'Healthy', latency: '31ms', traffic: '134K req', errors: '0.02%', color: 'orange' },
          { lon: 151.21,  lat: -33.87, name: 'Sydney · Australia',    code: 'SYD', status: 'Healthy', latency: '46ms', traffic: '74K req',  errors: '0.02%', color: 'orange' }
        ];

        // Layer 4: Curved Bezier Connection Arcs from Real Geographic Coordinates
        var routes = [
          { from: [-77.49, 39.04], to: [8.68, 50.11],   primary: true,  particle: '#F59E0B', dur: '3.0s' }, // Virginia -> Frankfurt
          { from: [8.68, 50.11],   to: [72.88, 19.08],  primary: true,  particle: '#4ADE80', dur: '2.6s' }, // Frankfurt -> Mumbai
          { from: [72.88, 19.08],  to: [103.82, 1.35],  primary: true,  particle: '#F59E0B', dur: '2.2s' }, // Mumbai -> Singapore
          { from: [-77.49, 39.04], to: [-46.63, -23.55],primary: false, particle: '#F59E0B', dur: '3.4s' }, // Virginia -> Sao Paulo
          { from: [72.88, 19.08],  to: [139.69, 35.69], primary: false, particle: '#4ADE80', dur: '2.9s' }, // Mumbai -> Tokyo
          { from: [-121.89, 37.34],to: [-77.49, 39.04], primary: false }, // San Jose -> Virginia
          { from: [-77.49, 39.04], to: [-99.13, 19.43], primary: false }, // Virginia -> Mexico City
          { from: [-77.49, 39.04], to: [-0.13, 51.51],  primary: false }, // Virginia -> London
          { from: [8.68, 50.11],   to: [-3.70, 40.42],  primary: false }, // Frankfurt -> Madrid
          { from: [8.68, 50.11],   to: [55.27, 25.20],  primary: false }, // Frankfurt -> Dubai
          { from: [8.68, 50.11],   to: [28.04, -26.20], primary: false }, // Frankfurt -> Johannesburg
          { from: [55.27, 25.20],  to: [72.88, 19.08],  primary: false }, // Dubai -> Mumbai
          { from: [72.88, 19.08],  to: [114.17, 22.32], primary: false }, // Mumbai -> Hong Kong
          { from: [103.82, 1.35],  to: [151.21, -33.87],primary: false }, // Singapore -> Sydney
          { from: [139.69, 35.69], to: [151.21, -33.87],primary: false }  // Tokyo -> Sydney
        ];

        if (routesLayer) {
          var routeFrag = document.createDocumentFragment();
          for (var r = 0; r < routes.length; r++) {
            var p1 = projection(routes[r].from);
            var p2 = projection(routes[r].to);
            if (!p1 || !p2) continue;
            var mx = (p1[0] + p2[0]) / 2;
            var my = (p1[1] + p2[1]) / 2;
            var dx = p2[0] - p1[0];
            var dy = p2[1] - p1[1];
            var dist = Math.sqrt(dx * dx + dy * dy);
            var lift = Math.min(68, dist * 0.24);
            var cx = mx;
            var cy = my - lift;
            var arcD = 'M ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);

            var arcEl = document.createElementNS(svgNS, 'path');
            arcEl.setAttribute('d', arcD);
            arcEl.setAttribute('stroke', '#E87A3E');
            arcEl.setAttribute('stroke-width', routes[r].primary ? '1.75' : '1.1');
            arcEl.setAttribute('stroke-opacity', routes[r].primary ? '0.85' : '0.48');
            if (routes[r].primary) arcEl.setAttribute('class', 'route-arc-flow');
            routeFrag.appendChild(arcEl);

            if (routes[r].particle) {
              var pkt = document.createElementNS(svgNS, 'circle');
              pkt.setAttribute('r', routes[r].primary ? '2.5' : '2.0');
              pkt.setAttribute('fill', routes[r].particle);
              var anim = document.createElementNS(svgNS, 'animateMotion');
              anim.setAttribute('dur', routes[r].dur);
              anim.setAttribute('repeatCount', 'indefinite');
              anim.setAttribute('path', arcD);
              pkt.appendChild(anim);
              routeFrag.appendChild(pkt);
            }
          }
          routesLayer.appendChild(routeFrag);
        }

        function attachPopMeta(el, pop) {
          el.setAttribute('class', 'map-node-hit cursor-pointer');
          el.setAttribute('data-pop-name', pop.name);
          el.setAttribute('data-pop-code', pop.code);
          el.setAttribute('data-pop-status', pop.status);
          el.setAttribute('data-pop-latency', pop.latency);
          el.setAttribute('data-pop-traffic', pop.traffic);
          el.setAttribute('data-pop-errors', pop.errors);
        }

        // Layer 5: Secondary PoPs
        if (secPopsLayer) {
          var popFrag = document.createDocumentFragment();
          for (var s = 0; s < secondaryPops.length; s++) {
            var sp = secondaryPops[s];
            var coords = projection([sp.lon, sp.lat]);
            if (!coords) continue;
            var g = document.createElementNS(svgNS, 'g');
            attachPopMeta(g, sp);
            g.setAttribute('transform', 'translate(' + coords[0].toFixed(1) + ',' + coords[1].toFixed(1) + ')');

            var glow = document.createElementNS(svgNS, 'circle');
            glow.setAttribute('r', sp.code === 'SIN' ? '14' : '11');
            glow.setAttribute('fill', sp.color === 'green' ? 'url(#glow-pop-green)' : 'url(#glow-pop-orange)');
            g.appendChild(glow);

            var dot = document.createElementNS(svgNS, 'circle');
            dot.setAttribute('r', sp.code === 'SIN' ? '3.4' : '2.8');
            dot.setAttribute('fill', sp.color === 'green' ? '#22C55E' : '#E87A3E');
            g.appendChild(dot);

            popFrag.appendChild(g);
          }
          secPopsLayer.appendChild(popFrag);
        }

        // Layer 6: Primary Hubs + Synchronized Callout Cards
        if (hubsLayer) {
          var hubFrag = document.createDocumentFragment();
          for (var h = 0; h < primaryHubs.length; h++) {
            var hb = primaryHubs[h];
            var hc = projection([hb.lon, hb.lat]);
            if (!hc) continue;

            var hg = document.createElementNS(svgNS, 'g');
            attachPopMeta(hg, hb);
            hg.setAttribute('transform', 'translate(' + hc[0].toFixed(1) + ',' + hc[1].toFixed(1) + ')');

            var isOrange = hb.status !== 'Healthy';
            var hGlow = document.createElementNS(svgNS, 'circle');
            hGlow.setAttribute('r', '48');
            hGlow.setAttribute('fill', isOrange ? 'url(#glow-orange)' : 'url(#glow-green)');
            hg.appendChild(hGlow);

            var r1 = document.createElementNS(svgNS, 'circle');
            r1.setAttribute('r', '19');
            r1.setAttribute('fill', 'none');
            r1.setAttribute('stroke', isOrange ? '#E87A3E' : '#22C55E');
            r1.setAttribute('stroke-width', '1.2');
            r1.setAttribute('class', 'hub-pulse-ring');
            hg.appendChild(r1);

            var r2 = document.createElementNS(svgNS, 'circle');
            r2.setAttribute('r', '19');
            r2.setAttribute('fill', 'none');
            r2.setAttribute('stroke', isOrange ? '#E87A3E' : '#22C55E');
            r2.setAttribute('stroke-width', '1.2');
            r2.setAttribute('class', 'hub-pulse-ring-delayed');
            hg.appendChild(r2);

            if (hb.kind === 'radar') {
              var coreRing = document.createElementNS(svgNS, 'circle');
              coreRing.setAttribute('r', '8.5');
              coreRing.setAttribute('fill', '#E87A3E');
              coreRing.setAttribute('fill-opacity', '0.35');
              coreRing.setAttribute('stroke', '#E87A3E');
              coreRing.setAttribute('stroke-width', '1.6');
              hg.appendChild(coreRing);

              var coreDot = document.createElementNS(svgNS, 'circle');
              coreDot.setAttribute('r', '3.8');
              coreDot.setAttribute('fill', '#FFFFFF');
              hg.appendChild(coreDot);
            } else {
              var pin = document.createElementNS(svgNS, 'path');
              pin.setAttribute('d', 'M 0 4 C -6 -4 -10 -9 -10 -14 A 10 10 0 1 1 10 -14 C 10 -9 6 -4 0 4 Z');
              pin.setAttribute('fill', '#22C55E');
              pin.setAttribute('fill-opacity', '0.94');
              pin.setAttribute('stroke', '#4ADE80');
              pin.setAttribute('stroke-width', '1.2');
              hg.appendChild(pin);

              var pinHole = document.createElementNS(svgNS, 'circle');
              pinHole.setAttribute('cx', '0');
              pinHole.setAttribute('cy', '-14');
              pinHole.setAttribute('r', '3.5');
              pinHole.setAttribute('fill', '#080D16');
              hg.appendChild(pinHole);
            }
            hubFrag.appendChild(hg);

            var callout = document.getElementById(hb.calloutId);
            if (callout) {
              callout.style.left = ((hc[0] / 840) * 100).toFixed(2) + '%';
              callout.style.top = (((hc[1] + 16) / 380) * 100).toFixed(2) + '%';
            }
          }
          hubsLayer.appendChild(hubFrag);
        }
      })();

      // 1b. Interactive Map Zoom, Pan, Layer Toggle & Expanded View
      (function initMapControls() {
        var box = document.getElementById('map-container-box');
        var stage = document.getElementById('map-pan-zoom-stage');
        var badge = document.getElementById('map-zoom-badge');
        var zoomInBtn = document.getElementById('map-zoom-in');
        var zoomOutBtn = document.getElementById('map-zoom-out');
        var zoomResetBtn = document.getElementById('map-zoom-reset');
        var layersBtn = document.getElementById('map-layers-btn');
        var fullscreenBtn = document.getElementById('map-fullscreen-btn');
        var fullscreenIcon = document.getElementById('map-fullscreen-icon');
        var fullscreenLabel = document.getElementById('map-fullscreen-label');
        var gridLayer = document.getElementById('map-grid-layer');

        if (!box || !stage) return;
        box.setAttribute('tabindex', '0');
        box.setAttribute('role', 'application');
        box.setAttribute('aria-label', 'Global edge network map. Arrow keys pan, plus and minus zoom, 0 or R resets the view.');
        box.addEventListener('keydown', function (e) {
          var handled = true;
          if (e.key === 'ArrowLeft') panX += 40;
          else if (e.key === 'ArrowRight') panX -= 40;
          else if (e.key === 'ArrowUp') panY += 40;
          else if (e.key === 'ArrowDown') panY -= 40;
          else if (e.key === '+' || e.key === '=') zoom = Math.min(MAX_ZOOM, zoom + STEP);
          else if (e.key === '-' || e.key === '_') zoom = Math.max(MIN_ZOOM, zoom - STEP);
          else if (e.key === '0' || e.key.toLowerCase() === 'r') { zoom = DEFAULT_ZOOM; panX = 0; panY = 0; }
          else handled = false;
          if (handled) { e.preventDefault(); applyTransform(); }
        });

        var DEFAULT_ZOOM = 1.15;
        var zoom = DEFAULT_ZOOM;
        var MIN_ZOOM = 0.8;
        var MAX_ZOOM = 2.6;
        var STEP = 0.25;
        var panX = 0;
        var panY = 0;
        var dragging = false;
        var startX = 0;
        var startY = 0;
        var startPanX = 0;
        var startPanY = 0;
        var gridVisible = true;
        var expanded = false;

        function clampPan() {
          var rect = box.getBoundingClientRect();
          var maxPanX = Math.max(40, (rect.width * (zoom - 1)) / 2 + 40);
          var maxPanY = Math.max(30, (rect.height * (zoom - 1)) / 2 + 30);
          if (zoom <= 1) {
            maxPanX = 36;
            maxPanY = 24;
          }
          panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
          panY = Math.max(-maxPanY, Math.min(maxPanY, panY));
        }

        function applyTransform() {
          clampPan();
          stage.style.transform = 'translate(' + panX.toFixed(1) + 'px, ' + panY.toFixed(1) + 'px) scale(' + zoom.toFixed(2) + ')';
          if (badge) badge.textContent = Math.round(zoom * 100) + '%';
          if (zoomInBtn) zoomInBtn.disabled = zoom >= MAX_ZOOM;
          if (zoomOutBtn) zoomOutBtn.disabled = zoom <= MIN_ZOOM;
        }

        if (zoomInBtn) {
          zoomInBtn.addEventListener('click', function () {
            zoom = Math.min(MAX_ZOOM, zoom + STEP);
            applyTransform();
          });
        }

        if (zoomOutBtn) {
          zoomOutBtn.addEventListener('click', function () {
            zoom = Math.max(MIN_ZOOM, zoom - STEP);
            if (zoom <= 1) {
              panX = 0;
              panY = 0;
            }
            applyTransform();
          });
        }

        if (zoomResetBtn) {
          zoomResetBtn.addEventListener('click', function () {
            zoom = DEFAULT_ZOOM;
            panX = 0;
            panY = 0;
            applyTransform();
          });
        }

        stage.addEventListener('dblclick', function () {
          if (zoom > 1.6) {
            zoom = DEFAULT_ZOOM;
            panX = 0;
            panY = 0;
          } else {
            zoom = 1.75;
          }
          applyTransform();
        });

        stage.addEventListener('pointerdown', function (e) {
          if (e.button !== 0) return;
          dragging = true;
          startX = e.clientX;
          startY = e.clientY;
          startPanX = panX;
          startPanY = panY;
          stage.style.transition = 'none';
          stage.setPointerCapture(e.pointerId);
        });

        stage.addEventListener('pointermove', function (e) {
          if (!dragging) return;
          panX = startPanX + (e.clientX - startX);
          panY = startPanY + (e.clientY - startY);
          applyTransform();
        });

        function endDrag(e) {
          if (!dragging) return;
          dragging = false;
          stage.style.transition = '';
          if (e && e.pointerId !== undefined && stage.hasPointerCapture(e.pointerId)) {
            stage.releasePointerCapture(e.pointerId);
          }
        }

        stage.addEventListener('pointerup', endDrag);
        stage.addEventListener('pointercancel', endDrag);

        if (layersBtn && gridLayer) {
          layersBtn.addEventListener('click', function () {
            gridVisible = !gridVisible;
            gridLayer.style.display = gridVisible ? '' : 'none';
            layersBtn.classList.toggle('border-accent/50', !gridVisible);
            layersBtn.classList.toggle('text-accent', !gridVisible);
          });
        }

        var mapCard = document.getElementById('global-edge-network-card');
        var backdrop = document.getElementById('map-fullscreen-backdrop');

        function setFullscreen(nextState) {
          expanded = nextState;
          if (mapCard) {
            mapCard.classList.toggle('lg:col-span-8', !expanded);
            mapCard.classList.toggle('fixed', expanded);
            mapCard.classList.toggle('inset-4', expanded);
            mapCard.classList.toggle('z-50', expanded);
          }
          if (backdrop) {
            backdrop.classList.toggle('hidden', !expanded);
          }
          document.body.style.overflow = expanded ? 'hidden' : '';
          if (fullscreenIcon) fullscreenIcon.textContent = expanded ? 'fullscreen_exit' : 'fullscreen';
          if (fullscreenLabel) fullscreenLabel.textContent = expanded ? 'Exit view' : 'View map';
          applyTransform();
        }

        if (fullscreenBtn) {
          fullscreenBtn.addEventListener('click', function () {
            setFullscreen(!expanded);
          });
        }

        if (backdrop) {
          backdrop.addEventListener('click', function () {
            if (expanded) setFullscreen(false);
          });
        }

        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && expanded) setFullscreen(false);
        });

        box.addEventListener('wheel', function (e) {
          if (!expanded && !e.ctrlKey) return;
          e.preventDefault();
          var delta = e.deltaY < 0 ? 0.15 : -0.15;
          zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom + delta));
          if (zoom <= 1) {
            panX = 0;
            panY = 0;
          }
          applyTransform();
        }, { passive: false });

        applyTransform();
      })();

      // 2. Number count-up animation
      function animateNumbers() {
        var els = document.querySelectorAll('.count-up');
        var duration = 1500;
        var stagger = 110;
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var start = performance.now();

        function step(now) {
          var allDone = true;
          for (var i = 0; i < els.length; i++) {
            var el = els[i];
            var target = parseFloat(el.getAttribute('data-target') || '0');
            var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            var suffix = el.getAttribute('data-suffix') || '';
            // Har number apni baari pe count up, easeOutExpo smooth end
            var progress = reduced ? 1 : Math.min(Math.max((now - start - i * stagger) / duration, 0), 1);
            var eased = progress >= 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            el.textContent = (target * eased).toFixed(decimals) + suffix;
            if (progress < 1) allDone = false;
          }
          if (!allDone) {
            requestAnimationFrame(step);
          }
        }
        requestAnimationFrame(step);
      }

      // 3. Fill animations: 0 se destination tak smooth (donut, bars)
      var fillRuns = {};
      function animateFill(key, duration, delay, onUpdate) {
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var run = (fillRuns[key] || 0) + 1;
        fillRuns[key] = run;
        if (reduced) { onUpdate(1); return; }
        onUpdate(0);
        var start = performance.now() + delay;
        function step(now) {
          if (fillRuns[key] !== run) return;
          var progress = Math.min(Math.max((now - start) / duration, 0), 1);
          var eased = 1 - Math.pow(1 - progress, 5);
          onUpdate(progress >= 1 ? 1 : eased);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      // Cache Performance donut: circle 0 se destination tak, segments
      // order me bharein (HIT fir MISS fir REVALIDATED), center count up
      var cacheDonutTarget = { hit: 94.2, miss: 4.1, reval: 1.7 };
      function applyCacheDonut(progress) {
        var circumference = 238.76;
        var hitLen = cacheDonutTarget.hit / 100 * circumference;
        var missLen = cacheDonutTarget.miss / 100 * circumference;
        var revalLen = cacheDonutTarget.reval / 100 * circumference;
        var filled = progress * circumference;
        var segments = [
          ['cache-donut-hit', hitLen, 0, 'cache-legend-hit', cacheDonutTarget.hit],
          ['cache-donut-miss', missLen, hitLen, 'cache-legend-miss', cacheDonutTarget.miss],
          ['cache-donut-reval', revalLen, hitLen + missLen, 'cache-legend-reval', cacheDonutTarget.reval]
        ];
        for (var i = 0; i < segments.length; i++) {
          var seg = segments[i];
          var shown = Math.min(Math.max(filled - seg[2], 0), seg[1]);
          var el = document.getElementById(seg[0]);
          if (el) {
            el.setAttribute('stroke-dasharray', shown.toFixed(2) + ' ' + circumference);
            el.setAttribute('stroke-dashoffset', (-seg[2]).toFixed(2));
            el.style.opacity = shown < 0.5 ? '0' : '1';
          }
          var legend = document.getElementById(seg[3]);
          if (legend) legend.textContent = (seg[1] ? seg[4] * shown / seg[1] : seg[4]).toFixed(1) + '%';
          if (i === 0) {
            var center = document.getElementById('cache-center-pct');
            if (center) center.textContent = (seg[1] ? seg[4] * shown / seg[1] : seg[4]).toFixed(1) + '%';
          }
        }
      }
      function animateDonut() {
        animateFill('cache-donut', 1500, 0, applyCacheDonut);
      }

      // Top Regions bars: 0 se destination width, percent count up
      function animateTopRegions() {
        var bars = document.querySelectorAll('#top-regions-list .region-bar');
        for (var i = 0; i < bars.length; i++) {
          (function (bar, index) {
            var targetW = parseFloat(bar.getAttribute('data-bar-w') || '0');
            var targetPct = parseFloat(bar.getAttribute('data-pct') || '0');
            var row = bar.closest('div.flex');
            var label = row ? row.querySelector('.region-pct') : null;
            animateFill('region-' + index, 1200, index * 110, function (progress) {
              bar.style.width = (targetW * progress).toFixed(1) + '%';
              if (label) label.textContent = (targetPct * progress).toFixed(1) + '%';
            });
          })(bars[i], i);
        }
      }

      // Cache Status: stacked bar order me fill, legend count up,
      // neeche wale column bars 0 height se destination tak
      function animateCacheStatus() {
        var names = ['HIT', 'STALE', 'MISS', 'BYPASSED'];
        var segments = [];
        var total = 0;
        for (var i = 0; i < names.length; i++) {
          var segEl = document.querySelector('div[title^="' + names[i] + ':"]');
          if (!segEl) continue;
          var pct = parseFloat((segEl.getAttribute('title') || '').split(':')[1]) || 0;
          segments.push({ el: segEl, pct: pct, start: total });
          total += pct;
        }
        var legendTargets = [
          ['HIT', 1.10, 2, 'M'], ['STALE', 64, 0, 'K'],
          ['MISS', 51, 0, 'K'], ['BYPASS', 21, 0, 'K']
        ];
        var spans = document.querySelectorAll('span');
        var legends = legendTargets.map(function (target) {
          for (var j = 0; j < spans.length; j++) {
            if (spans[j].textContent.indexOf(target[0] + ' ') === 0 && spans[j].className.indexOf('tabular-nums') !== -1) return spans[j];
          }
          return null;
        });
        var badge = null;
        for (var b = 0; b < spans.length; b++) {
          if (spans[b].textContent.indexOf('Hit Ratio') !== -1) { badge = spans[b]; break; }
        }
        animateFill('cache-status-bar', 1500, 0, function (progress) {
          var filled = progress * total;
          for (var k = 0; k < segments.length; k++) {
            var seg = segments[k];
            var shown = Math.min(Math.max(filled - seg.start, 0), seg.pct);
            seg.el.style.width = shown.toFixed(2) + '%';
            var legend = legends[k];
            if (legend) {
              var t = legendTargets[k];
              legend.textContent = t[0] + ' ' + (t[1] * (seg.pct ? shown / seg.pct : 1)).toFixed(t[2]) + t[3];
            }
          }
          if (badge) badge.textContent = (94.2 * progress).toFixed(1) + '% Hit Ratio';
        });
        var svg = document.querySelector('svg[aria-label="Cache status breakdown chart"]');
        if (svg) {
          var rects = svg.querySelectorAll('rect');
          for (var r = 0; r < rects.length; r++) {
            (function (rect, index) {
              if (!rect.getAttribute('data-target-h')) {
                rect.setAttribute('data-target-h', rect.getAttribute('height') || '0');
                rect.setAttribute('data-base-y', String(parseFloat(rect.getAttribute('y') || '0') + parseFloat(rect.getAttribute('height') || '0')));
              }
              var targetH = parseFloat(rect.getAttribute('data-target-h') || '0');
              var baseY = parseFloat(rect.getAttribute('data-base-y') || '0');
              animateFill('cache-status-col-' + index, 1100, Math.floor(index / 2) * 60, function (progress) {
                var h = targetH * progress;
                rect.setAttribute('height', h.toFixed(2));
                rect.setAttribute('y', (baseY - h).toFixed(2));
              });
            })(rects[r], r);
          }
        }
      }

      // 4. Interactive Map Tabs (Traffic | Latency | Errors) + PoP Hover Tooltips
      var tabMetrics = {
        traffic: { usa: '88ms', eu: '41ms', in: '12ms', routeOpacity: '1' },
        latency: { usa: '88ms P95', eu: '41ms P95', in: '12ms P95', routeOpacity: '0.85' },
        errors: { usa: '0.18%', eu: '0.02%', in: '0.01%', routeOpacity: '0.55' }
      };
      var activeMapMode = 'traffic';
      var routesLayer = document.getElementById('map-routes-layer');

      var mapTabBtns = document.querySelectorAll('.map-tab-btn');
      for (var t = 0; t < mapTabBtns.length; t++) {
        mapTabBtns[t].addEventListener('click', function () {
          for (var k = 0; k < mapTabBtns.length; k++) {
            mapTabBtns[k].setAttribute('aria-selected', 'false');
            mapTabBtns[k].className = 'map-tab-btn px-3 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change';
          }
          this.setAttribute('aria-selected', 'true');
          this.className = 'map-tab-btn px-3 py-1 rounded-sm bg-nav-active text-on-surface border border-accent/50 transition-colors duration-state-change';

          activeMapMode = this.getAttribute('data-map-tab') || 'traffic';
          var data = tabMetrics[activeMapMode] || tabMetrics.traffic;
          document.getElementById('hub-usa-metric').textContent = data.usa;
          document.getElementById('hub-eu-metric').textContent = data.eu;
          document.getElementById('hub-in-metric').textContent = data.in;
          if (routesLayer) {
            routesLayer.style.opacity = data.routeOpacity;
          }
        });
      }

      // 4b. PoP Node Hover Tooltip
      var mapBox = document.getElementById('map-container-box');
      var mapTooltip = document.getElementById('map-node-tooltip');
      var ttName = document.getElementById('map-tt-name');
      var ttCode = document.getElementById('map-tt-code');
      var ttStatus = document.getElementById('map-tt-status');
      var ttMetric = document.getElementById('map-tt-metric');
      var ttSub = document.getElementById('map-tt-sub');
      var nodeHits = document.querySelectorAll('.map-node-hit');

      if (mapBox && mapTooltip) {
        for (var n = 0; n < nodeHits.length; n++) {
          nodeHits[n].addEventListener('mouseenter', function () {
            var name = this.getAttribute('data-pop-name') || '';
            var code = this.getAttribute('data-pop-code') || '';
            var status = this.getAttribute('data-pop-status') || 'Healthy';
            var latency = this.getAttribute('data-pop-latency') || '';
            var traffic = this.getAttribute('data-pop-traffic') || '';
            var errors = this.getAttribute('data-pop-errors') || '';

            if (ttName) ttName.textContent = name;
            if (ttCode) ttCode.textContent = code;
            if (ttStatus) {
              ttStatus.textContent = status;
              ttStatus.className = status === 'Healthy'
                ? 'font-label text-label-sm text-on-success'
                : 'font-label text-label-sm text-on-warning';
            }
            if (ttMetric) {
              ttMetric.textContent = activeMapMode === 'errors' ? errors + ' err' : latency;
            }
            if (ttSub) {
              ttSub.textContent = traffic + ' · ' + errors + ' error rate';
            }
            mapTooltip.classList.remove('hidden');
          });

          nodeHits[n].addEventListener('mousemove', function (e) {
            var rect = mapBox.getBoundingClientRect();
            var x = e.clientX - rect.left + 14;
            var y = e.clientY - rect.top - 12;
            var maxX = rect.width - mapTooltip.offsetWidth - 12;
            var maxY = rect.height - mapTooltip.offsetHeight - 12;
            mapTooltip.style.left = Math.max(12, Math.min(maxX, x)) + 'px';
            mapTooltip.style.top = Math.max(12, Math.min(maxY, y)) + 'px';
          });

          nodeHits[n].addEventListener('mouseleave', function () {
            mapTooltip.classList.add('hidden');
          });
        }
      }

      // 5. Replay animations on refresh click
      var refreshBtn = document.getElementById('replay-animations-btn');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
          animateNumbers();
          animateDonut();
          animateTopRegions();
          animateCacheStatus();
          var animated = document.querySelectorAll('.chart-line-draw, .chart-area-fade, .bar-fill-animate');
          for (var i = 0; i < animated.length; i++) {
            var node = animated[i];
            node.style.animation = 'none';
            void node.offsetWidth;
            node.style.animation = '';
          }
        });
      }

      // 6. Reusable, data-configurable SVG Sparkline component
      function renderSparkline(container) {
        var rawPoints = (container.getAttribute('data-points') || '').split(',');
        var points = [];
        for (var i = 0; i < rawPoints.length; i++) {
          var num = parseFloat(rawPoints[i].trim());
          if (!isNaN(num)) points.push(num);
        }
        if (points.length < 2) return;

        var id = container.getAttribute('data-sparkline') || ('spark-' + Math.random().toString(36).slice(2, 7));
        var color = container.getAttribute('data-color') || '#E87A3E';
        var h = parseFloat(container.getAttribute('data-height') || '40');
        var strokeWidth = container.getAttribute('data-stroke-width') || '1.75';
        var fillOpacity = container.getAttribute('data-fill-opacity') || '0.3';
        var w = 100;
        var padY = 4;

        var min = Math.min.apply(null, points);
        var max = Math.max.apply(null, points);
        var range = max - min || 1;

        var coords = [];
        for (var j = 0; j < points.length; j++) {
          var x = (j / (points.length - 1)) * w;
          var y = h - padY - ((points[j] - min) / range) * (h - padY * 2);
          coords.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
        }

        // Smooth quadratic curve segments
        var lineD = 'M' + coords[0].x + ' ' + coords[0].y;
        for (var k = 0; k < coords.length - 1; k++) {
          var curr = coords[k];
          var next = coords[k + 1];
          var midX = Number(((curr.x + next.x) / 2).toFixed(2));
          var midY = Number(((curr.y + next.y) / 2).toFixed(2));
          lineD += ' Q' + curr.x + ' ' + curr.y + ' ' + midX + ' ' + midY;
        }
        var last = coords[coords.length - 1];
        lineD += ' T' + last.x + ' ' + last.y;

        var areaD = lineD + ' L' + last.x + ' ' + h + ' L' + coords[0].x + ' ' + h + ' Z';
        var gradId = 'kpi-spark-grad-' + id;

        container.innerHTML =
          '<svg width="100%" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" class="block w-full max-w-full overflow-hidden" aria-hidden="true">' +
            '<defs>' +
              '<linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1">' +
                '<stop offset="0%" stop-color="' + color + '" stop-opacity="' + fillOpacity + '"/>' +
                '<stop offset="100%" stop-color="' + color + '" stop-opacity="0"/>' +
              '</linearGradient>' +
            '</defs>' +
            '<path d="' + areaD + '" fill="url(#' + gradId + ')"/>' +
            '<path d="' + lineD + '" fill="none" stroke="' + color + '" stroke-width="' + strokeWidth + '" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>' +
          '</svg>';
      }

      function initKpiSparklines() {
        var sparklines = document.querySelectorAll('.kpi-sparkline');
        for (var i = 0; i < sparklines.length; i++) {
          renderSparkline(sparklines[i]);
        }
      }

      // 7. Live Throughput rolling-history controller (20-30 points, ready for backend polling/WS)
      var liveTpContainer = document.getElementById('live-throughput-chart');
      var liveTpValueEl = document.getElementById('live-throughput-value');
      var liveTpDeltaEl = document.getElementById('live-throughput-delta');
      var liveTpHistory = [];
      var LIVE_TP_MAX_POINTS = 24;
      var liveTpPollTimer = null;

      function renderLiveThroughput() {
        if (!liveTpContainer || liveTpHistory.length < 2) return;
        liveTpContainer.setAttribute('data-sparkline', 'live-throughput');
        liveTpContainer.setAttribute('data-points', liveTpHistory.join(','));
        liveTpContainer.setAttribute('data-color', '#E87A3E');
        liveTpContainer.setAttribute('data-height', '44');
        liveTpContainer.setAttribute('data-stroke-width', '1.85');
        liveTpContainer.setAttribute('data-fill-opacity', '0.34');
        /* Recharts component chart render karta hai */
      }

      if (liveTpContainer) {
        var initialRaw = (liveTpContainer.getAttribute('data-points') || '').split(',');
        for (var p = 0; p < initialRaw.length; p++) {
          var val = parseFloat(initialRaw[p].trim());
          if (!isNaN(val)) liveTpHistory.push(val);
        }
        if (liveTpHistory.length > LIVE_TP_MAX_POINTS) {
          liveTpHistory = liveTpHistory.slice(-LIVE_TP_MAX_POINTS);
        }
        renderLiveThroughput();
      }

      window.EdgeXThroughput = {
        getHistory: function () {
          return liveTpHistory.slice();
        },
        pushPoint: function (reqPerSecK, deltaLabel) {
          if (typeof reqPerSecK !== 'number' || isNaN(reqPerSecK)) return;
          liveTpHistory.push(reqPerSecK);
          if (liveTpHistory.length > LIVE_TP_MAX_POINTS) {
            liveTpHistory.shift();
          }
          if (liveTpValueEl) {
            liveTpValueEl.textContent = reqPerSecK.toFixed(1) + 'k req/s';
          }
          if (liveTpDeltaEl && typeof deltaLabel === 'string') {
            liveTpDeltaEl.textContent = deltaLabel;
          }
          renderLiveThroughput();
        },
        connectPolling: function (endpointUrl, intervalMs) {
          if (liveTpPollTimer) clearInterval(liveTpPollTimer);
          if (!endpointUrl) return;
          var ms = typeof intervalMs === 'number' && intervalMs >= 1000 ? intervalMs : 5000;
          liveTpPollTimer = setInterval(function () {
            fetch(endpointUrl)
              .then(function (res) { return res.ok ? res.json() : null; })
              .then(function (payload) {
                if (payload && typeof payload.reqPerSecK === 'number') {
                  window.EdgeXThroughput.pushPoint(payload.reqPerSecK, payload.deltaLabel);
                }
              })
              .catch(function () { /* keep last valid snapshot on transient network error */ });
          }, ms);
        }
      };

      // 8. Requests over time interactive chart & time-range controller
      (function initRequestsOverTime() {
        var svg = document.getElementById('requests-time-svg');
        var wrap = document.getElementById('req-chart-wrap');
        var tooltip = document.getElementById('req-chart-tooltip');
        var ttTime = document.getElementById('req-tooltip-time');
        var ttVal = document.getElementById('req-tooltip-val');
        var crosshair = document.getElementById('req-crosshair');
        var activeDot = document.getElementById('req-active-dot');
        var orangeLine = document.getElementById('req-orange-line');
        var orangeArea = document.getElementById('req-orange-area');
        var greenLine = document.getElementById('req-green-line');
        var greenArea = document.getElementById('req-green-area');
        var rangeBtn = document.getElementById('req-range-btn');
        var rangeMenu = document.getElementById('req-range-menu');
        var rangeLabel = document.getElementById('req-range-label');
        var subtitle = document.getElementById('req-time-subtitle');
        if (!svg || !wrap) return;

        var X_MIN = 38, X_MAX = 452, Y_TOP = 26, Y_BOT = 122;

        var presets = {
          '1h': {
            label: 'Last 1h',
            subtitle: 'All zones · per 5 min',
            xLabels: ['-60m', '-45m', '-30m', '-15m', 'Now'],
            yLabels: ['100K', '50K', '0'],
            peakIdx: 8,
            points: [
              { t: '21:35', v: 42.1 }, { t: '21:40', v: 46.8 }, { t: '21:45', v: 51.2 },
              { t: '21:50', v: 49.5 }, { t: '21:55', v: 58.4 }, { t: '22:00', v: 64.9 },
              { t: '22:05', v: 71.3 }, { t: '22:10', v: 79.0 }, { t: '22:15', v: 88.4 },
              { t: '22:20', v: 81.2 }, { t: '22:25', v: 76.5 }, { t: '22:30', v: 78.9 },
              { t: '22:35', v: 82.4 }
            ],
            compare: [36, 38, 40, 41, 44, 46, 48, 51, 53, 52, 50, 52, 54],
            maxVal: 100
          },
          '6h': {
            label: 'Last 6h',
            subtitle: 'All zones · per 15 min',
            xLabels: ['-6h', '-4.5h', '-3h', '-1.5h', 'Now'],
            yLabels: ['250K', '125K', '0'],
            peakIdx: 7,
            points: [
              { t: '16:30', v: 68.0 }, { t: '17:00', v: 74.5 }, { t: '17:30', v: 89.2 },
              { t: '18:00', v: 104.6 }, { t: '18:30', v: 132.1 }, { t: '19:00', v: 164.8 },
              { t: '19:30', v: 192.4 }, { t: '20:00', v: 214.0 }, { t: '20:30', v: 186.5 },
              { t: '21:00', v: 158.2 }, { t: '21:30', v: 142.0 }, { t: '22:00', v: 149.3 },
              { t: '22:30', v: 154.7 }
            ],
            compare: [55, 60, 68, 76, 84, 92, 102, 108, 104, 98, 94, 96, 101],
            maxVal: 250
          },
          '24h': {
            label: 'Last 24h',
            subtitle: 'All zones · per minute',
            xLabels: ['00:00', '06:00', '12:00', '18:00', 'Now'],
            yLabels: ['1M', '500K', '0'],
            peakIdx: 7,
            points: [
              { t: '00:00', v: 14.5 }, { t: '01:40', v: 16.7 }, { t: '03:20', v: 19.8 },
              { t: '05:00', v: 24.0 }, { t: '06:40', v: 31.2 }, { t: '08:20', v: 52.1 },
              { t: '10:00', v: 72.9 }, { t: '14:20', v: 86.2 }, { t: '16:00', v: 81.2 },
              { t: '17:40', v: 62.5 }, { t: '19:20', v: 45.8 }, { t: '21:00', v: 34.4 },
              { t: '22:00', v: 29.2 }, { t: '22:45', v: 33.3 }, { t: '23:15', v: 30.2 },
              { t: 'Now', v: 32.3 }
            ],
            compare: [18.8, 21.9, 25.0, 30.2, 35.4, 40.6, 37.5, 41.7, 45.8, 47.9, 44.8, 49.0],
            maxVal: 100
          },
          '7d': {
            label: 'Last 7d',
            subtitle: 'All zones · hourly',
            xLabels: ['7d ago', '5d ago', '3d ago', '1d ago', 'Now'],
            yLabels: ['2M', '1M', '0'],
            peakIdx: 9,
            points: [
              { t: 'Dec 17', v: 620 }, { t: 'Dec 18', v: 740 }, { t: 'Dec 18 PM', v: 810 },
              { t: 'Dec 19', v: 780 }, { t: 'Dec 19 PM', v: 940 }, { t: 'Dec 20', v: 1120 },
              { t: 'Dec 21', v: 1280 }, { t: 'Dec 21 PM', v: 1410 }, { t: 'Dec 22', v: 1520 },
              { t: 'Dec 22 PM', v: 1740 }, { t: 'Dec 23', v: 1490 }, { t: 'Dec 23 PM', v: 1360 },
              { t: 'Now', v: 1420 }
            ],
            compare: [540, 610, 650, 690, 720, 780, 840, 890, 930, 980, 950, 910, 940],
            maxVal: 2000
          }
        };

        var currentPreset = presets['24h'];
        var renderedCoords = [];
        var pollTimer = null;

        function formatRate(val, maxVal) {
          if (maxVal >= 1000 && val >= 1000) return (val / 1000).toFixed(2) + 'M req/min';
          return val.toFixed(1).replace(/\.0$/, '') + 'K req/min';
        }

        function buildCoords(values, maxVal) {
          var out = [];
          for (var i = 0; i < values.length; i++) {
            var x = X_MIN + (i / (values.length - 1)) * (X_MAX - X_MIN);
            var ratio = Math.max(0, Math.min(1, values[i] / maxVal));
            var y = Y_BOT - ratio * (Y_BOT - Y_TOP);
            out.push({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
          }
          return out;
        }

        function coordsToPath(coords) {
          var d = 'M' + coords[0].x + ' ' + coords[0].y;
          for (var i = 1; i < coords.length; i++) {
            d += ' L' + coords[i].x + ' ' + coords[i].y;
          }
          return d;
        }

        function setHoverIndex(idx) {
          if (!renderedCoords.length) return;
          var i = Math.max(0, Math.min(renderedCoords.length - 1, idx));
          var pt = renderedCoords[i];
          var item = currentPreset.points[i];
          if (crosshair) {
            crosshair.setAttribute('x1', pt.x);
            crosshair.setAttribute('x2', pt.x);
          }
          if (activeDot) {
            activeDot.setAttribute('cx', pt.x);
            activeDot.setAttribute('cy', pt.y);
          }
          if (ttTime) ttTime.textContent = item.t;
          if (ttVal) ttVal.textContent = formatRate(item.v, currentPreset.maxVal);
          if (tooltip) {
            var pct = Math.max(18, Math.min(82, (pt.x / 460) * 100));
            tooltip.style.left = pct.toFixed(1) + '%';
          }
        }

        function renderPreset(preset) {
          currentPreset = preset;
          var vals = [];
          for (var i = 0; i < preset.points.length; i++) vals.push(preset.points[i].v);
          renderedCoords = buildCoords(vals, preset.maxVal);
          var lineD = coordsToPath(renderedCoords);
          var areaD = lineD + ' L' + X_MAX + ' ' + Y_BOT + ' L' + X_MIN + ' ' + Y_BOT + ' Z';
          if (orangeLine) orangeLine.setAttribute('d', lineD);
          if (orangeArea) orangeArea.setAttribute('d', areaD);

          if (preset.compare && preset.compare.length >= 2) {
            var cmpCoords = buildCoords(preset.compare, preset.maxVal);
            var cmpD = coordsToPath(cmpCoords);
            if (greenLine) greenLine.setAttribute('d', cmpD);
            if (greenArea) greenArea.setAttribute('d', cmpD + ' L' + X_MAX + ' ' + Y_BOT + ' L' + X_MIN + ' ' + Y_BOT + ' Z');
          }

          var yIds = ['req-y-top', 'req-y-mid', 'req-y-bot'];
          for (var y = 0; y < 3; y++) {
            var yEl = document.getElementById(yIds[y]);
            if (yEl && preset.yLabels[y] !== undefined) yEl.textContent = preset.yLabels[y];
          }
          for (var x = 0; x < 5; x++) {
            var xEl = document.getElementById('req-x-' + x);
            if (xEl && preset.xLabels[x] !== undefined) xEl.textContent = preset.xLabels[x];
          }
          if (subtitle) subtitle.textContent = preset.subtitle;
          if (rangeLabel) rangeLabel.textContent = preset.label;
          setHoverIndex(preset.peakIdx || Math.floor(renderedCoords.length / 2));
        }

        svg.addEventListener('mousemove', function (e) {
          var rect = svg.getBoundingClientRect();
          if (!rect.width) return;
          var svgX = ((e.clientX - rect.left) / rect.width) * 460;
          var clamped = Math.max(X_MIN, Math.min(X_MAX, svgX));
          var ratio = (clamped - X_MIN) / (X_MAX - X_MIN);
          var idx = Math.round(ratio * (renderedCoords.length - 1));
          setHoverIndex(idx);
        });

        svg.addEventListener('mouseleave', function () {
          setHoverIndex(currentPreset.peakIdx || Math.floor(renderedCoords.length / 2));
        });

        if (rangeBtn && rangeMenu) {
          rangeBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            var isHidden = rangeMenu.classList.contains('hidden');
            rangeMenu.classList.toggle('hidden', !isHidden);
            rangeBtn.setAttribute('aria-expanded', String(isHidden));
          });

          var options = rangeMenu.querySelectorAll('.req-range-option');
          for (var o = 0; o < options.length; o++) {
            options[o].addEventListener('click', function () {
              var key = this.getAttribute('data-range');
              if (presets[key]) renderPreset(presets[key]);
              for (var m = 0; m < options.length; m++) {
                options[m].setAttribute('aria-selected', 'false');
                options[m].className = 'req-range-option w-full text-left px-3 py-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change';
              }
              this.setAttribute('aria-selected', 'true');
              this.className = 'req-range-option w-full text-left px-3 py-1.5 text-on-surface bg-nav-active transition-colors duration-state-change';
              rangeMenu.classList.add('hidden');
              rangeBtn.setAttribute('aria-expanded', 'false');
            });
          }

          document.addEventListener('click', function () {
            if (!rangeMenu.classList.contains('hidden')) {
              rangeMenu.classList.add('hidden');
              rangeBtn.setAttribute('aria-expanded', 'false');
            }
          });
        }

        renderPreset(presets['24h']);

        window.EdgeXRequestsChart = {
          setData: function (customPreset) {
            if (customPreset && customPreset.points && customPreset.points.length >= 2) {
              renderPreset(customPreset);
            }
          },
          connectPolling: function (endpointUrl, intervalMs) {
            if (pollTimer) clearInterval(pollTimer);
            if (!endpointUrl) return;
            var ms = typeof intervalMs === 'number' && intervalMs >= 2000 ? intervalMs : 15000;
            pollTimer = setInterval(function () {
              fetch(endpointUrl)
                .then(function (res) { return res.ok ? res.json() : null; })
                .then(function (payload) {
                  if (payload && payload.points && payload.points.length >= 2) {
                    renderPreset(payload);
                  }
                })
                .catch(function () {});
            }, ms);
          }
        };
      })();

      // 9. Cache Performance & Top Regions data controllers (demo defaults + backend polling hooks)
      (function initCacheAndRegions() {
        var CIRCUMFERENCE = 238.76;
        var defaultCacheData = {
          hitPct: 94.2,
          missPct: 4.1,
          revalPct: 1.7,
          hitsLabel: '1.17M hits',
          missesLabel: '72K misses',
          revalLabel: '21K reval',
          bypassedLabel: 'Bypassed 12K'
        };

        function renderCachePerformance(data, animate) {
          var hit = Number(data.hitPct) || 0;
          var miss = Number(data.missPct) || 0;
          var reval = Number(data.revalPct) || 0;
          var total = hit + miss + reval || 100;
          cacheDonutTarget = {
            hit: (hit / total) * 100,
            miss: (miss / total) * 100,
            reval: (reval / total) * 100
          };
          var statHits = document.getElementById('cache-stat-hits');
          var statMisses = document.getElementById('cache-stat-misses');
          var statReval = document.getElementById('cache-stat-reval');
          var statBypassed = document.getElementById('cache-stat-bypassed');
          if (statHits && data.hitsLabel) statHits.textContent = data.hitsLabel;
          if (statMisses && data.missesLabel) statMisses.textContent = data.missesLabel;
          if (statReval && data.revalLabel) statReval.textContent = data.revalLabel;
          if (statBypassed && data.bypassedLabel) statBypassed.textContent = data.bypassedLabel;
          if (animate === false) applyCacheDonut(1);
          else animateDonut();
        }

        var defaultRegions = [
          { name: 'India', pct: 38.9 },
          { name: 'USA', pct: 35.6 },
          { name: 'Europe', pct: 18.2 },
          { name: 'Singapore', pct: 4.1 },
          { name: 'Others', pct: 3.2 }
        ];

        function renderTopRegions(regions, totalLabel) {
          var list = document.getElementById('top-regions-list');
          var sub = document.getElementById('top-regions-subtitle');
          if (!list || !Array.isArray(regions) || !regions.length) return;
          if (sub && totalLabel) sub.textContent = 'By requests · ' + totalLabel;

          var maxPct = 0;
          for (var i = 0; i < regions.length; i++) {
            if (regions[i].pct > maxPct) maxPct = regions[i].pct;
          }
          maxPct = maxPct || 100;

          var html = '';
          for (var j = 0; j < regions.length; j++) {
            var r = regions[j];
            var barW = Math.max(4, Math.min(100, (r.pct / maxPct) * 78));
            html +=
              '<div class="flex items-center gap-2.5 min-w-0">' +
                '<span data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface w-20 shrink-0">' + r.name + '</span>' +
                '<div class="flex-1 min-w-0 h-2 rounded-full bg-surface-container-highest overflow-hidden">' +
                  '<div class="region-bar h-full rounded-full bg-accent" data-bar-w="' + barW.toFixed(1) + '" data-pct="' + Number(r.pct).toFixed(1) + '" style="width: 0%;"></div>' +
                '</div>' +
                '<span data-design-text-token="mono-sm" class="region-pct font-mono text-mono-sm text-on-surface tabular-nums w-12 text-right shrink-0">0.0%</span>' +
              '</div>';
          }
          list.innerHTML = html;
          animateTopRegions();
        }

        renderCachePerformance(defaultCacheData);
        renderTopRegions(defaultRegions, '1.24M total');

        window.EdgeXCacheChart = {
          setData: renderCachePerformance,
          connectPolling: function (endpointUrl, intervalMs) {
            if (!endpointUrl) return;
            var ms = typeof intervalMs === 'number' && intervalMs >= 2000 ? intervalMs : 15000;
            setInterval(function () {
              fetch(endpointUrl)
                .then(function (res) { return res.ok ? res.json() : null; })
                .then(function (payload) { if (payload) renderCachePerformance(payload, false); })
                .catch(function () {});
            }, ms);
          }
        };

        window.EdgeXTopRegions = {
          setData: renderTopRegions,
          connectPolling: function (endpointUrl, intervalMs) {
            if (!endpointUrl) return;
            var ms = typeof intervalMs === 'number' && intervalMs >= 2000 ? intervalMs : 15000;
            setInterval(function () {
              fetch(endpointUrl)
                .then(function (res) { return res.ok ? res.json() : null; })
                .then(function (payload) {
                  if (payload && Array.isArray(payload.regions)) {
                    renderTopRegions(payload.regions, payload.totalLabel);
                  }
                })
                .catch(function () {});
            }, ms);
          }
        };
      })();

      // 10. Global Search (Cmd+K), Topbar Dropdowns, Deploy Modal & Keyboard Shortcuts
      (function initTopbarAndSearch() {
        var toastEl = document.getElementById('edgex-toast');
        var toastMsg = document.getElementById('edgex-toast-msg');
        var toastTimer = null;

        function showToast(msg) {
          if (!toastEl || !toastMsg) return;
          toastMsg.textContent = msg;
          toastEl.classList.remove('hidden');
          if (toastTimer) clearTimeout(toastTimer);
          toastTimer = setTimeout(function () {
            toastEl.classList.add('hidden');
          }, 2800);
        }

        // Dropdown/Popover helper
        var popoverPairs = [
          { btn: 'zone-dropdown-btn', menu: 'zone-dropdown-menu' },
          { btn: 'env-dropdown-btn', menu: 'env-dropdown-menu' },
          { btn: 'global-time-btn', menu: 'global-time-menu' },
          { btn: 'notifications-btn', menu: 'notifications-popover' },
          { btn: 'help-btn', menu: 'help-popover' }
        ];

        function closeAllPopovers(exceptMenuId) {
          for (var i = 0; i < popoverPairs.length; i++) {
            var b = document.getElementById(popoverPairs[i].btn);
            var m = document.getElementById(popoverPairs[i].menu);
            if (m && popoverPairs[i].menu !== exceptMenuId) {
              m.classList.add('hidden');
              if (b) b.setAttribute('aria-expanded', 'false');
            }
          }
        }

        for (var p = 0; p < popoverPairs.length; p++) {
          (function (pair) {
            var btn = document.getElementById(pair.btn);
            var menu = document.getElementById(pair.menu);
            if (!btn || !menu) return;
            btn.addEventListener('click', function (e) {
              e.stopPropagation();
              var wasHidden = menu.classList.contains('hidden');
              closeAllPopovers(pair.menu);
              menu.classList.toggle('hidden', !wasHidden);
              btn.setAttribute('aria-expanded', wasHidden ? 'true' : 'false');
            });
            menu.addEventListener('click', function (e) { e.stopPropagation(); });
          })(popoverPairs[p]);
        }

        document.addEventListener('click', function () { closeAllPopovers(null); });

        // Zone switcher
        var zoneLabel = document.getElementById('zone-dropdown-label');
        var zoneMenu = document.getElementById('zone-dropdown-menu');
        var zoneOpts = document.querySelectorAll('.zone-option');
        for (var z = 0; z < zoneOpts.length; z++) {
          zoneOpts[z].addEventListener('click', function () {
            var val = this.getAttribute('data-zone');
            if (zoneLabel) zoneLabel.textContent = val;
            for (var j = 0; j < zoneOpts.length; j++) {
              zoneOpts[j].className = 'zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest';
            }
            this.className = 'zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active';
            if (zoneMenu) zoneMenu.classList.add('hidden');
            showToast('Switched zone to ' + val);
          });
        }

        // Environment switcher
        var envLabel = document.getElementById('env-dropdown-label');
        var envDot = document.getElementById('env-status-dot');
        var envMenu = document.getElementById('env-dropdown-menu');
        var envOpts = document.querySelectorAll('.env-option');
        for (var ev = 0; ev < envOpts.length; ev++) {
          envOpts[ev].addEventListener('click', function () {
            var val = this.getAttribute('data-env');
            var dotCls = this.getAttribute('data-dot') || 'bg-success-solid';
            if (envLabel) envLabel.textContent = val;
            if (envDot) envDot.className = 'w-2 h-2 rounded-full ' + dotCls;
            for (var j = 0; j < envOpts.length; j++) {
              envOpts[j].className = 'env-option w-full text-left px-3 py-1.5 flex items-center gap-2 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest';
            }
            this.className = 'env-option w-full text-left px-3 py-1.5 flex items-center gap-2 font-body text-body-sm text-on-surface bg-nav-active';
            if (envMenu) envMenu.classList.add('hidden');
            showToast('Environment set to ' + val);
          });
        }

        // Global time range switcher (syncs with Requests over time chart)
        var timeLabel = document.getElementById('global-time-label');
        var timeMenu = document.getElementById('global-time-menu');
        var timeOpts = document.querySelectorAll('.global-time-option');
        for (var tm = 0; tm < timeOpts.length; tm++) {
          timeOpts[tm].addEventListener('click', function () {
            var range = this.getAttribute('data-range');
            var lbl = this.getAttribute('data-label');
            if (timeLabel) timeLabel.textContent = lbl;
            for (var j = 0; j < timeOpts.length; j++) {
              timeOpts[j].className = 'global-time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest';
            }
            this.className = 'global-time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active';
            if (timeMenu) timeMenu.classList.add('hidden');
            var chartOpt = document.querySelector('.req-range-option[data-range="' + range + '"]');
            if (chartOpt) chartOpt.click();
            showToast('Telemetry range: ' + lbl);
          });
        }

        // Mark all notifications read
        var markReadBtn = document.getElementById('mark-all-read-btn');
        var notifDot = document.getElementById('notifications-dot');
        if (markReadBtn) {
          markReadBtn.addEventListener('click', function () {
            if (notifDot) notifDot.classList.add('hidden');
            closeAllPopovers(null);
            showToast('All notifications marked as read');
          });
        }

        // Profile button
        var profileBtn = document.getElementById('profile-btn');
        if (profileBtn) {
          profileBtn.addEventListener('click', function () {
            window.location.href = '/settings/';
          });
        }

        // Global Search Command Palette (Cmd+K)
        var cmdkModal = document.getElementById('cmdk-modal');
        var cmdkBackdrop = document.getElementById('cmdk-backdrop');
        var cmdkInput = document.getElementById('cmdk-input');
        var cmdkResults = document.getElementById('cmdk-results');
        var searchTrigger = document.getElementById('global-search-trigger');
        var cmdkClose = document.getElementById('cmdk-close');

        var searchIndex = [
          { type: 'Node', title: 'Mumbai · ap-south-1 (BOM)', meta: '12ms · Operational', action: 'toast', target: 'Mumbai (BOM) — 12ms · 486K req · Healthy' },
          { type: 'Node', title: 'Frankfurt · eu-central-1 (FRA)', meta: '41ms · Operational', action: 'toast', target: 'Frankfurt (FRA) — 41ms · 312K req · Healthy' },
          { type: 'Node', title: 'Virginia · us-east-1 (IAD)', meta: '88ms · High CPU (78%)', action: 'toast', target: 'Virginia (IAD) — 88ms · 442K req · Degraded' },
          { type: 'Node', title: 'Singapore · ap-southeast-1 (SIN)', meta: '24ms · Operational', action: 'toast', target: 'Singapore (SIN) — 24ms · 148K req · Healthy' },
          { type: 'Domain', title: 'acme-platform', meta: 'Production · 1.24M req', action: 'zone', target: 'acme-platform' },
          { type: 'Domain', title: 'api.acme.io', meta: 'Production · TLS 1.3', action: 'zone', target: 'api.acme.io' },
          { type: 'Domain', title: 'cdn.acme.io', meta: 'Static Assets · 94.2% HIT', action: 'zone', target: 'cdn.acme.io' },
          { type: 'Cache Rule', title: '/static/* — Edge Cache 30d', meta: 'Priority #1 · Active', action: 'toast', target: 'Rule #1: /static/* (Cache Everything · 30d TTL)' },
          { type: 'Cache Rule', title: '/api/* — Bypass Cache', meta: 'Priority #2 · Active', action: 'toast', target: 'Rule #2: /api/* (Bypass · Origin Direct)' },
          { type: 'Origin', title: 'origin-ap-01.acme.io', meta: '48ms avg · Healthy', action: 'toast', target: 'Origin origin-ap-01.acme.io — Healthy (0.00% err)' },
          { type: 'Origin', title: 'origin-us-01.acme.io', meta: '194ms avg · Elevated', action: 'toast', target: 'Origin origin-us-01.acme.io — Elevated (0.18% err)' },
          { type: 'Action', title: 'Open Fullscreen Edge Map', meta: 'Shortcut: F', action: 'map', target: '' },
          { type: 'Action', title: 'Deploy Edge Configuration', meta: 'New Rollout', action: 'deploy', target: '' },
          { type: 'Action', title: 'Refresh All Telemetry', meta: 'Shortcut: R', action: 'refresh', target: '' }
        ];

        var activeIdx = 0;
        var filteredItems = searchIndex.slice();

        function renderSearchResults(query) {
          if (!cmdkResults) return;
          var q = (query || '').trim().toLowerCase();
          filteredItems = searchIndex.filter(function (item) {
            return !q || item.title.toLowerCase().indexOf(q) !== -1 || item.type.toLowerCase().indexOf(q) !== -1 || item.meta.toLowerCase().indexOf(q) !== -1;
          });
          if (activeIdx >= filteredItems.length) activeIdx = 0;

          if (!filteredItems.length) {
            cmdkResults.innerHTML = '<div class="px-4 py-6 text-center font-body text-body-sm text-on-surface-variant">No matching domains, nodes, rules, or actions.</div>';
            return;
          }

          var html = '';
          for (var i = 0; i < filteredItems.length; i++) {
            var it = filteredItems[i];
            var isSel = i === activeIdx;
            html +=
              '<button type="button" data-cmdk-idx="' + i + '" class="cmdk-item w-full text-left px-3 py-2 rounded flex items-center justify-between gap-3 ' + (isSel ? 'bg-nav-active border border-accent/40' : 'hover:bg-surface-container-highest border border-transparent') + '">' +
                '<div class="flex items-center gap-2.5 min-w-0">' +
                  '<span class="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant shrink-0">' + it.type + '</span>' +
                  '<span class="font-body text-body-sm text-on-surface truncate">' + it.title + '</span>' +
                '</div>' +
                '<span class="font-mono text-mono-sm text-on-surface-variant shrink-0">' + it.meta + '</span>' +
              '</button>';
          }
          cmdkResults.innerHTML = html;

          var btns = cmdkResults.querySelectorAll('.cmdk-item');
          for (var b = 0; b < btns.length; b++) {
            btns[b].addEventListener('click', function () {
              var idx = parseInt(this.getAttribute('data-cmdk-idx'), 10);
              executeSearchItem(filteredItems[idx]);
            });
          }
        }

        function openCmdk() {
          if (!cmdkModal) return;
          closeAllPopovers(null);
          cmdkModal.classList.remove('hidden');
          activeIdx = 0;
          if (cmdkInput) {
            cmdkInput.value = '';
            renderSearchResults('');
            setTimeout(function () { cmdkInput.focus(); }, 20);
          }
        }

        function closeCmdk() {
          if (cmdkModal) cmdkModal.classList.add('hidden');
        }

        function executeSearchItem(item) {
          if (!item) return;
          closeCmdk();
          if (item.action === 'zone') {
            var zBtn = document.querySelector('.zone-option[data-zone="' + item.target + '"]');
            if (zBtn) zBtn.click();
          } else if (item.action === 'map') {
            var fsBtn = document.getElementById('map-fullscreen-btn');
            if (fsBtn) fsBtn.click();
          } else if (item.action === 'deploy') {
            openDeployModal();
          } else if (item.action === 'refresh') {
            var rBtn = document.getElementById('replay-animations-btn');
            if (rBtn) rBtn.click();
          } else {
            showToast(item.target);
          }
        }

        if (searchTrigger) searchTrigger.addEventListener('click', openCmdk);
        if (cmdkClose) cmdkClose.addEventListener('click', closeCmdk);
        if (cmdkBackdrop) cmdkBackdrop.addEventListener('click', closeCmdk);

        if (cmdkInput) {
          cmdkInput.addEventListener('input', function () {
            activeIdx = 0;
            renderSearchResults(this.value);
          });
          cmdkInput.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              activeIdx = (activeIdx + 1) % Math.max(1, filteredItems.length);
              renderSearchResults(this.value);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              activeIdx = (activeIdx - 1 + filteredItems.length) % Math.max(1, filteredItems.length);
              renderSearchResults(this.value);
            } else if (e.key === 'Enter' && filteredItems[activeIdx]) {
              e.preventDefault();
              executeSearchItem(filteredItems[activeIdx]);
            }
          });
        }

        // Deploy Modal
        var deployModal = document.getElementById('deploy-modal');
        var deployBtn = document.getElementById('deploy-btn');
        var deployBackdrop = document.getElementById('deploy-backdrop');
        var deployCancel = document.getElementById('deploy-cancel');
        var deployConfirm = document.getElementById('deploy-confirm');
        var deployTarget = document.getElementById('deploy-target');
        var deployConfig = document.getElementById('deploy-config');

        function openDeployModal() {
          if (!deployModal) return;
          closeAllPopovers(null);
          deployModal.classList.remove('hidden');
        }
        function closeDeployModal() {
          if (deployModal) deployModal.classList.add('hidden');
        }

        var deployProgressWrap = document.getElementById('deploy-progress-wrap');
        var deployProgressLabel = document.getElementById('deploy-progress-label');
        var deployProgressPct = document.getElementById('deploy-progress-pct');
        var deployProgressBar = document.getElementById('deploy-progress-bar');
        var deployRollback = document.getElementById('deploy-rollback');

        if (deployBtn) deployBtn.addEventListener('click', openDeployModal);
        if (deployBackdrop) deployBackdrop.addEventListener('click', closeDeployModal);
        if (deployCancel) deployCancel.addEventListener('click', closeDeployModal);
        if (deployRollback) {
          deployRollback.addEventListener('click', function () {
            closeDeployModal();
            showToast('Rolled back production edge to v2.4.0 across 142 PoPs');
          });
        }
        if (deployConfirm) {
          deployConfirm.addEventListener('click', function () {
            var target = deployTarget ? deployTarget.value : 'All Edge PoPs';
            var cfg = deployConfig ? deployConfig.value : 'Edge Config';
            if (deployProgressWrap) {
              deployProgressWrap.classList.remove('hidden');
              deployProgressLabel.textContent = 'Validating bundle...';
              deployProgressPct.textContent = '35%';
              deployProgressBar.style.width = '35%';
              setTimeout(function () {
                deployProgressLabel.textContent = 'Syncing 142 PoPs...';
                deployProgressPct.textContent = '78%';
                deployProgressBar.style.width = '78%';
              }, 350);
              setTimeout(function () {
                deployProgressLabel.textContent = 'Live in Production';
                deployProgressPct.textContent = '100%';
                deployProgressBar.style.width = '100%';
              }, 700);
              setTimeout(function () {
                deployProgressWrap.classList.add('hidden');
                closeDeployModal();
                showToast('Deployed ' + cfg + ' via ' + target);
              }, 1050);
            } else {
              closeDeployModal();
              showToast('Deployed ' + cfg + ' to ' + target);
            }
          });
        }

        // Global Keyboard Shortcuts
        document.addEventListener('keydown', function (e) {
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdkModal && !cmdkModal.classList.contains('hidden')) closeCmdk();
            else openCmdk();
          } else if (e.key === 'Escape') {
            closeCmdk();
            closeDeployModal();
            closeAllPopovers(null);
          } else if (!e.metaKey && !e.ctrlKey && !e.altKey && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
            if (e.key.toLowerCase() === 'f') {
              var fsBtn = document.getElementById('map-fullscreen-btn');
              if (fsBtn) fsBtn.click();
            } else if (e.key.toLowerCase() === 'r') {
              var rBtn = document.getElementById('replay-animations-btn');
              if (rBtn) rBtn.click();
              showToast('Telemetry refreshed');
            }
          }
        });
      })();


      // Chart hover detail: har chart pe tooltip (Requests chart ka apna
      // crosshair tooltip pehle se hai, ab hover pe hi dikhta hai)
      function initChartHovers() {
        function timeLabels(count) {
          var labels = [];
          for (var i = 0; i < count; i++) {
            if (i === count - 1) labels.push('Now');
            else labels.push('-' + Math.round(24 - (i * 24) / (count - 1)) + 'h');
          }
          return labels;
        }
        var sparkMeta = {
          'requests': { title: 'Requests', label: 'Requests', color: '#E87A3E', format: function (v) { return (v / 58 * 1.24).toFixed(2) + 'M'; } },
          'cache-hit': { title: 'Cache HIT', label: 'Hit ratio', color: '#E87A3E', format: function (v) { return (v / 42 * 94.2).toFixed(1) + '%'; } },
          'p95-latency': { title: 'P95 Latency', label: 'P95', color: '#22C55E', format: function (v) { return Math.round(v * 38 / 22) + 'ms'; } }
        };
        var sparks = document.querySelectorAll('.kpi-sparkline');
        for (var i = 0; i < sparks.length; i++) {
          var meta = sparkMeta[sparks[i].getAttribute('data-sparkline')];
          if (!meta) continue;
          var pts = (sparks[i].getAttribute('data-points') || '').split(',').map(Number).filter(function (n) { return !isNaN(n); });
          attachChartHover(sparks[i], {
            title: meta.title, xLabels: timeLabels(pts.length), marker: true,
            series: [{ label: meta.label, color: meta.color, values: pts, format: meta.format }]
          });
        }
        // Cache Performance donut: poore donut pe hover, angle se segment
        var donutHit = document.getElementById('cache-donut-hit');
        var donutBox = donutHit && donutHit.closest('svg') ? donutHit.closest('svg').parentElement : null;
        if (donutBox) {
          donutBox.addEventListener('mousemove', function (e) {
            var rect = donutBox.getBoundingClientRect();
            var dx = e.clientX - (rect.left + rect.width / 2);
            var dy = e.clientY - (rect.top + rect.height / 2);
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < rect.width * 0.28 || dist > rect.width * 0.55) { hideChartTooltip(); return; }
            var pct = ((Math.atan2(dx, -dy) * 180 / Math.PI) + 360) % 360 / 3.6;
            var row = pct < 94.2
              ? ['#E87A3E', 'HIT', '94.2% · 1.17M hits']
              : pct < 98.3
                ? ['#6B7280', 'MISS', '4.1% · 72K misses']
                : ['#4B5563', 'REVALIDATED', '1.7% · 21K reval'];
            showChartTooltip(segmentHtml('Cache Performance', [row]), e.clientX, e.clientY);
          });
          donutBox.addEventListener('mouseleave', hideChartTooltip);
        }
        // Latency percentiles chart (values path ke y se, axis 0-80ms)
        var latSvg = document.querySelector('svg[aria-label="Latency percentiles chart"]');
        if (latSvg) {
          var toMs = function (ys) { return ys.map(function (y) { return Math.round((124 - y) * 80 / 102); }); };
          attachChartHover(latSvg, {
            title: 'Latency', xLabels: timeLabels(9),
            series: [
              { label: 'P99', color: '#F97316', values: toMs([42,45,38,31,24,35,40,33,37]), format: function (v) { return v + 'ms'; } },
              { label: 'P95', color: '#E87A3E', values: toMs([74,72,68,60,56,64,69,71,73]), format: function (v) { return v + 'ms'; } },
              { label: 'P50', color: '#22C55E', values: toMs([105,104,102,100,99,103,104,102,103]), format: function (v) { return v + 'ms'; } }
            ]
          });
        }
        // Cache status bars (hit/miss % bar height se)
        var cacheSvg = document.querySelector('svg[aria-label="Cache status breakdown chart"]');
        if (cacheSvg) {
          var toPct = function (hs) { return hs.map(function (h) { return Math.round(h / 104 * 1000) / 10; }); };
          attachChartHover(cacheSvg, {
            title: 'Cache status', xLabels: timeLabels(12),
            series: [
              { label: 'HIT', color: '#E87A3E', values: toPct([90,92,88,94,96,93,89,94,97,95,96,98]), format: function (v) { return v.toFixed(1) + '%'; } },
              { label: 'MISS', color: '#6B7280', values: toPct([6,5,7,4,4,5,7,4,3,4,4,3]), format: function (v) { return v.toFixed(1) + '%'; } }
            ]
          });
        }
        // Top Regions bars
        var regionRows = [
          ['#E87A3E', 'India', '38.9% · 482K requests'],
          ['#E87A3E', 'USA', '35.6% · 441K requests'],
          ['#E87A3E', 'Europe', '18.2% · 226K requests'],
          ['#E87A3E', 'Singapore', '4.1% · 51K requests'],
          ['#E87A3E', 'Others', '3.2% · 40K requests']
        ];
        var regionEls = document.querySelectorAll('#top-regions-list > div');
        for (var r = 0; r < regionEls.length && r < regionRows.length; r++) {
          attachSegmentHover(regionEls[r], segmentHtml('Top Regions', [regionRows[r]]));
        }
        // Node Health mini latency sparklines
        var miniSvgs = document.querySelectorAll('svg[width="64"]');
        for (var m = 0; m < miniSvgs.length; m++) {
          var path = miniSvgs[m].querySelector('path');
          if (!path) continue;
          var ys = [];
          var nums = (path.getAttribute('d') || '').match(/-?\d+\.?\d*/g) || [];
          for (var n = 1; n < nums.length; n += 2) ys.push(Number(nums[n]));
          if (ys.length < 2) continue;
          attachChartHover(miniSvgs[m], {
            title: 'Node latency', xLabels: timeLabels(ys.length),
            series: [{ label: 'Latency', color: '#22C55E', values: ys.map(function (y) { return Math.round((22 - y) * 1.2); }), format: function (v) { return v + 'ms'; } }]
          });
        }
      }

      // Start animations and render KPI sparklines on load
      initKpiSparklines();
      initChartHovers();
      animateNumbers();
      animateCacheStatus();
    
}

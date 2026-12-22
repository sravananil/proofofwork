/* Reusable Proof of Work (POW) case-study renderer & interactive widgets. */
(() => {
  const ICONS = {
    film: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm2 2v2h2V7H6Zm0 4v2h2v-2H6Zm0 4v2h2v-2H6Zm10-8v2h2V7h-2Zm0 4v2h2v-2h-2Zm0 4v2h2v-2h-2ZM10 8.5v7l5-3.5-5-3.5Z"/></svg>',
    desktop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v2h3v2H7v-2h3v-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v10h16V6H4Z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.6 6.4-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Zm-3.6 2.7a.9.9 0 1 0 .9.9.9.9 0 0 0-.9-.9Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Zm-1.1 13.3-3.2-3.2 1.4-1.4 1.8 1.8 4.2-4.2 1.4 1.4-5.6 5.6Z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.9 5.1L19 9l-5.1 1.9L12 16l-1.9-5.1L5 9l5.1-1.9L12 2Zm6.5 13 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5ZM5.5 14l.8 2.2L8.5 17l-2.2.8L5.5 20l-.8-2.2L2.5 17l2.2-.8.8-2.2Z"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5v2h2v2H8v-2h2v-2H5a2 2 0 0 1-2-2V5Zm2 0v10h14V5H5Z"/></svg>',
    server: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm0 9h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Zm2-6v1h2V7H6Zm0 9v1h2v-1H6Z"/></svg>',
    cog: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5A3.5 3.5 0 1 0 15.5 12 3.5 3.5 0 0 0 12 8.5Zm9 4.5v-2l-2.1-.6a7.3 7.3 0 0 0-.7-1.7l1.1-1.9-1.4-1.4-1.9 1.1a7.3 7.3 0 0 0-1.7-.7L13 3h-2l-.6 2.1a7.3 7.3 0 0 0-1.7.7L6.8 4.7 5.4 6.1l1.1 1.9a7.3 7.3 0 0 0-.7 1.7L3.7 10.3v2l2.1.6a7.3 7.3 0 0 0 .7 1.7l-1.1 1.9 1.4 1.4 1.9-1.1a7.3 7.3 0 0 0 1.7.7L11 20.6h2l.6-2.1a7.3 7.3 0 0 0 1.7-.7l1.9 1.1 1.4-1.4-1.1-1.9a7.3 7.3 0 0 0 .7-1.7L21 13Z"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h2v2h2V3h2v2h2a2 2 0 0 1 2 2v2h2v2h-2v2h2v2h-2v2a2 2 0 0 1-2 2h-2v2h-2v-2h-2v2H9v-2H7a2 2 0 0 1-2-2v-2H3v-2h2v-2H3V9h2V7a2 2 0 0 1 2-2h2V3Zm-2 4v10h10V7H7Zm2 2h6v6H9V9Z"/></svg>',
    database: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C7.58 3 4 4.57 4 6.5v11C4 19.43 7.58 21 12 21s8-1.57 8-3.5v-11C20 4.57 16.42 3 12 3Zm0 2c3.52 0 6 .96 6 1.5S15.52 8 12 8s-6-.96-6-1.5S8.48 5 12 5Zm0 14c-3.52 0-6-.96-6-1.5v-2.8c1.45.8 3.62 1.3 6 1.3s4.55-.5 6-1.3v2.8c0 .54-2.48 1.5-6 1.5Zm0-5c-3.52 0-6-.96-6-1.5V9.7c1.45.8 3.62 1.3 6 1.3s4.55-.5 6-1.3v2.8c0 .54-2.48 1.5-6 1.5Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 16.2 5.3 12l1.4-1.4 2.8 2.8 7.8-7.8 1.4 1.4-9.2 9.2Z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.1c-3.34.73-4.04-1.6-4.04-1.6-.54-1.38-1.32-1.75-1.32-1.75-1.08-.74.08-.73.08-.73 1.2.09 1.83 1.23 1.83 1.23 1.06 1.82 2.78 1.29 3.46.99.11-.77.41-1.29.75-1.59-2.66-.3-5.46-1.33-5.46-5.92 0-1.31.47-2.38 1.23-3.22-.12-.31-.54-1.56.12-3.25 0 0 1-.33 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.56 3.3-1.23 3.3-1.23.66 1.69.25 2.94.13 3.25.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.61-5.47 5.91.43.37.81 1.09.81 2.2v3.25c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z"/></svg>',
    warning: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3Zm0 5.4 6.2 10.6H5.8L12 8.4Zm-1 3.6v3.5h2V12h-2Zm0 4.5v1.8h2v-1.8h-2Z"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-4.2 12.6c.7.6 1.2 1.4 1.3 2.4h5.8c.1-1 .6-1.8 1.3-2.4A7 7 0 0 0 12 2Zm-2.5 17h5v1.5a1.5 1.5 0 0 1-1.5 1.5h-2a1.5 1.5 0 0 1-1.5-1.5V19Z"/></svg>'
  };

  const TECH_ICON_URLS = {
    react: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    ts: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
    js: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    vite: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
    tailwind: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    python: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    flask: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg',
    fastapi: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
    sqlite: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg',
    postgres: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
    redis: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg',
    opencv: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg',
    pytorch: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg',
    electron: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/electron/electron-original.svg',
    docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
    cube: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg',
    ai: 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/gemini-color.svg',
    chart: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prometheus/prometheus-original.svg'
  };

  const escapeHtml = (value) =>
    String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const getIcon = (key) => ICONS[key] || ICONS.cpu;

  const getTechVisual = (iconKey) => {
    const url = TECH_ICON_URLS[iconKey];
    if (url) {
      const darkInvert = iconKey === 'flask' || iconKey === 'cube' ? ' class="dark-invert"' : '';
      return `<img src="${url}" alt="" width="20" height="20" loading="lazy"${darkInvert} />`;
    }
    return `<span class="pow-tech-svg">${getIcon(iconKey)}</span>`;
  };

  let activeProjectId = (window.POW_PROJECTS && window.POW_PROJECTS[0]?.id) || 'shortloom';

  const encodePath = (value) => encodeURI(String(value ?? ''));

  const openLightbox = (type, src, title, caption) => {
    const lightbox = document.getElementById('pow-lightbox');
    const body = document.getElementById('pow-lightbox-body');
    const cap = document.getElementById('pow-lightbox-caption');
    if (!lightbox || !body || !cap || !src) return;

    const safeSrc = escapeHtml(encodePath(src));
    if (type === 'video') {
      body.innerHTML = `<video controls autoplay playsinline src="${safeSrc}"></video>`;
    } else {
      body.innerHTML = `<img src="${safeSrc}" alt="${escapeHtml(title)}" />`;
    }
    cap.textContent = `${title}${caption ? ` — ${caption}` : ''}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    const lightbox = document.getElementById('pow-lightbox');
    const body = document.getElementById('pow-lightbox-body');
    if (!lightbox || !body) return;
    lightbox.hidden = true;
    body.innerHTML = '';
    document.body.style.overflow = '';
  };

  const renderDirectory = (projects, currentId, onSelect) => {
    const nav = document.getElementById('pow-directory');
    const mobileSelect = document.getElementById('pow-mobile-select');
    if (!nav) return;

    nav.innerHTML = projects
      .map(
        (p) => `
        <button type="button" class="pow-dir-item${p.id === currentId ? ' is-active' : ''}" data-pow-project="${escapeHtml(p.id)}" aria-current="${p.id === currentId ? 'page' : 'false'}">
          <span class="pow-dir-num">${escapeHtml(p.number)}</span>
          <span class="pow-dir-icon">${getIcon(p.icon)}</span>
          <span class="pow-dir-meta">
            <strong>${escapeHtml(p.name)}</strong>
            <small>${escapeHtml(p.shortDesc)}</small>
          </span>
          <span class="pow-dir-arrow" aria-hidden="true">→</span>
        </button>`
      )
      .join('');

    if (mobileSelect) {
      mobileSelect.innerHTML = projects
        .map(
          (p) =>
            `<option value="${escapeHtml(p.id)}"${p.id === currentId ? ' selected' : ''}>${escapeHtml(p.number)}. ${escapeHtml(p.name)} — ${escapeHtml(p.shortDesc)}</option>`
        )
        .join('');
      mobileSelect.onchange = (e) => onSelect(e.target.value, true);
    }

    nav.querySelectorAll('[data-pow-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSelect(btn.getAttribute('data-pow-project'), true);
      });
    });
  };

  const renderHeroPreview = (project) => {
    const p = project.heroPreview;
    if (p.mediaType === 'image' && p.mediaSrc) {
      return `
        <button type="button" class="pow-hero-preview pow-hero-preview--btn" data-media-type="image" data-media-src="${escapeHtml(p.mediaSrc)}" data-media-title="${escapeHtml(p.title)}" data-media-caption="${escapeHtml(p.subtitle)}">
          <div class="pow-preview-chrome">
            <span class="chrome-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="chrome-badge">${escapeHtml(p.badge)}</span>
          </div>
          <div class="pow-preview-img-wrap">
            <img src="${escapeHtml(encodePath(p.mediaSrc))}" alt="${escapeHtml(p.title)}" loading="lazy" />
            <span class="pow-zoom-badge">Expand ↗</span>
          </div>
          <div class="pow-preview-foot">
            <strong>${escapeHtml(p.title)}</strong>
            <span>${escapeHtml(p.subtitle)}</span>
          </div>
        </button>`;
    }

    if (p.mediaType === 'video' && p.mediaSrc) {
      return `
        <div class="pow-hero-preview">
          <div class="pow-preview-chrome">
            <span class="chrome-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="chrome-badge">${escapeHtml(p.badge)}</span>
          </div>
          <div class="pow-preview-video-wrap">
            <video controls muted playsinline preload="metadata" poster="${escapeHtml(encodePath(p.posterSrc || ''))}" src="${escapeHtml(encodePath(p.mediaSrc))}"></video>
          </div>
          <div class="pow-preview-foot">
            <strong>${escapeHtml(p.title)}</strong>
            <span>${escapeHtml(p.subtitle)}</span>
          </div>
        </div>`;
    }

    return `
      <div class="pow-hero-preview pow-hero-preview--blueprint">
        <div class="pow-preview-chrome">
          <span class="chrome-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="chrome-badge">${escapeHtml(p.badge)}</span>
        </div>
        <div class="pow-blueprint-body">
          <div class="pow-blueprint-title">${escapeHtml(p.title)}</div>
          <div class="pow-blueprint-sub">${escapeHtml(p.subtitle)}</div>
          <div class="pow-blueprint-flow">${escapeHtml(p.blueprintTitle || p.subtitle)}</div>
          <ul class="pow-blueprint-points">
            ${(p.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
      </div>`;
  };

  const renderCaseStudy = (project) => {
    const stage = document.getElementById('pow-stage');
    if (!stage || !project) return;

    const firstNode = project.architecture.nodes[0];

    stage.innerHTML = `
      <article class="pow-case">
        <!-- 01. Project Introduction -->
        <section class="pow-hero-card">
          <div class="pow-hero-copy">
            <span class="pow-featured-pill">${escapeHtml(project.category)}</span>
            <h2>${escapeHtml(project.name)}</h2>
            <p class="pow-hero-tagline">${escapeHtml(project.tagline)}</p>
            <p class="pow-hero-overview">${escapeHtml(project.overview)}</p>
            <div class="pow-hero-tags">
              ${project.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="pow-hero-actions">
              <button type="button" class="pow-btn pow-btn--primary" data-scroll-arch>
                <span>Inspect Architecture</span><span aria-hidden="true">↓</span>
              </button>
              ${
                project.liveUrl
                  ? `<a class="pow-btn pow-btn--primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo <span aria-hidden="true">↗</span></a>`
                  : ''
              }
              <a class="pow-btn pow-btn--ghost" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.github}
                <span>View Source</span>
              </a>
            </div>
          </div>
          ${renderHeroPreview(project)}
        </section>

        <!-- 02. The Problem -->
        <section class="pow-block" id="pow-sec-problem">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>02 • THE PROBLEM</span>
          </div>
          <div class="pow-problem-grid">
            <div class="pow-card pow-card--before">
              <div class="pow-card-title-row">
                <span class="pow-circle-icon warn">${ICONS.warning}</span>
                <h3>Before — The Problem</h3>
              </div>
              <ul class="pow-bullet-list">
                ${project.problem.before.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
            <div class="pow-card pow-card--after">
              <div class="pow-card-title-row">
                <span class="pow-circle-icon info">${ICONS.bulb}</span>
                <h3>After — My Solution</h3>
              </div>
              <ul class="pow-bullet-list">
                ${project.problem.after.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <!-- 03. Technology Stack -->
        <section class="pow-block" id="pow-sec-tech">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>03 • TECH STACK</span>
          </div>
          <div class="pow-tech-grid">
            ${project.techStack
              .map(
                (t) => `
              <div class="pow-tech-tile">
                <div class="pow-tech-icon">${getTechVisual(t.icon)}</div>
                <div class="pow-tech-text">
                  <strong>${escapeHtml(t.name)}</strong>
                  <span>${escapeHtml(t.role)}</span>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </section>

        <!-- 04. System Architecture + 05. Architecture Explained -->
        <section class="pow-block" id="pow-sec-arch">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>04 • SYSTEM ARCHITECTURE</span>
            <span class="pow-block-hint">Click any node to inspect input, processing &amp; output</span>
          </div>

          <div class="pow-arch-canvas">
            <div class="pow-arch-flow">
              ${project.architecture.nodes
                .map(
                  (node, idx) => `
                <button type="button" class="pow-arch-node${idx === 0 ? ' is-selected' : ''}" data-arch-node="${escapeHtml(node.id)}">
                  <span class="pow-arch-layer">${escapeHtml(node.layer)}</span>
                  <div class="pow-arch-node-head">
                    <span class="pow-arch-node-icon">${getIcon(node.icon)}</span>
                    <strong>${escapeHtml(node.label)}</strong>
                  </div>
                  ${
                    node.subItems?.length
                      ? `<div class="pow-arch-subitems">${node.subItems.map((s) => `<span>${escapeHtml(s)}</span>`).join('')}</div>`
                      : ''
                  }
                </button>
                ${idx < project.architecture.nodes.length - 1 ? '<span class="pow-arch-arrow" aria-hidden="true">→</span>' : ''}
              `
                )
                .join('')}
            </div>

            <div class="pow-arch-inspector" id="pow-arch-inspector">
              ${renderArchInspector(firstNode)}
            </div>
          </div>

          <div class="pow-sub-heading">05 • Architecture, Explained</div>
          <div class="pow-arch-explained-grid">
            ${project.architecture.nodes
              .map(
                (node, idx) => `
              <div class="pow-explain-card">
                <div class="pow-explain-head">
                  <span class="pow-step-num">${idx + 1}</span>
                  <h4>${escapeHtml(node.label)}</h4>
                </div>
                <p class="pow-explain-resp">${escapeHtml(node.responsibility)}</p>
                <dl class="pow-explain-io">
                  <div><dt>Input</dt><dd>${escapeHtml(node.input)}</dd></div>
                  <div><dt>Output</dt><dd>${escapeHtml(node.output)}</dd></div>
                  <div><dt>Talks to</dt><dd>${escapeHtml(node.communicatesWith)}</dd></div>
                </dl>
              </div>`
              )
              .join('')}
          </div>
        </section>

        <!-- 06. How It Works (Execution Flow) -->
        <section class="pow-block" id="pow-sec-flow">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>06 • HOW IT WORKS (EXECUTION FLOW)</span>
            <span class="pow-block-hint">Click any step to expand internal execution</span>
          </div>
          <div class="pow-flow-strip">
            ${project.executionFlow
              .map(
                (step, idx) => `
              <button type="button" class="pow-flow-step${idx === 0 ? ' is-open' : ''}" data-flow-idx="${idx}" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                <div class="pow-flow-top">
                  <span class="pow-flow-badge">${escapeHtml(step.step)}</span>
                  <span class="pow-flow-tech">${escapeHtml(step.tech)}</span>
                </div>
                <h4>${escapeHtml(step.title)}</h4>
                <p class="pow-flow-summary">${escapeHtml(step.summary)}</p>
                <p class="pow-flow-detail">${escapeHtml(step.detail)}</p>
              </button>`
              )
              .join('')}
          </div>
        </section>

        <!-- 07. My Contributions (MANDATORY) -->
        <section class="pow-block" id="pow-sec-contrib">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>07 • MY CONTRIBUTIONS — WHAT I BUILT</span>
          </div>
          <div class="pow-contrib-shell">
            <p class="pow-contrib-summary">${escapeHtml(project.contributions.summary)}</p>
            <div class="pow-contrib-grid">
              ${project.contributions.builtByMe
                .map(
                  (item, idx) => `
                <div class="pow-contrib-card">
                  <span class="pow-contrib-num">0${idx + 1}</span>
                  <div>
                    <h4>${escapeHtml(item.area)}</h4>
                    <p>${escapeHtml(item.detail)}</p>
                  </div>
                </div>`
                )
                .join('')}
            </div>
            <div class="pow-contrib-boundary">
              <div class="pow-boundary-col">
                <strong>Third-Party Models, Libraries &amp; External Services Used</strong>
                <ul>
                  ${project.contributions.externalUsed.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
                </ul>
              </div>
              <div class="pow-boundary-note">
                <strong>Verification &amp; Ownership Scope</strong>
                <p>${escapeHtml(project.contributions.verificationNote)}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 08. Engineering Challenges -->
        <section class="pow-block" id="pow-sec-challenges">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>08 • ENGINEERING CHALLENGES</span>
          </div>
          <div class="pow-challenges-grid">
            ${project.challenges
              .map(
                (ch) => `
              <div class="pow-challenge-card">
                <div class="pow-challenge-head">
                  <span class="pow-circle-icon info">${ICONS.cpu}</span>
                  <h4>${escapeHtml(ch.title)}</h4>
                </div>
                <dl class="pow-challenge-dl">
                  <div><dt>Why difficult</dt><dd>${escapeHtml(ch.whyDifficult)}</dd></div>
                  <div><dt>Approach</dt><dd>${escapeHtml(ch.approach)}</dd></div>
                  <div><dt>Decision</dt><dd>${escapeHtml(ch.decision)}</dd></div>
                </dl>
              </div>`
              )
              .join('')}
          </div>
        </section>

        <!-- 09. Outcome & Delivered -->
        <section class="pow-block" id="pow-sec-outcomes">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>09 • OUTCOME &amp; DELIVERED</span>
          </div>
          <div class="pow-outcomes-wrap">
            <ul class="pow-outcome-list">
              ${project.outcomes.bullets
                .map((b) => `<li><span class="pow-outcome-check">${ICONS.check}</span><span>${escapeHtml(b)}</span></li>`)
                .join('')}
            </ul>
            <div class="pow-outcome-metrics">
              ${project.outcomes.metrics
                .map(
                  (m) => `
                <div class="pow-metric-tile">
                  <strong>${escapeHtml(m.value)}</strong>
                  <span>${escapeHtml(m.label)}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>

        <!-- 10. Results in Action -->
        <section class="pow-block" id="pow-sec-media">
          <div class="pow-block-head">
            <span class="pow-block-kicker"><i class="kicker-bar"></i>10 • RESULTS IN ACTION</span>
          </div>
          <div class="pow-media-grid">
            ${project.media
              .map((item) => {
                if (item.type === 'video' && item.src) {
                  return `
                    <div class="pow-media-card">
                      <div class="pow-media-frame">
                        <video controls muted playsinline preload="metadata" poster="${escapeHtml(encodePath(item.poster || ''))}" src="${escapeHtml(encodePath(item.src))}"></video>
                      </div>
                      <div class="pow-media-meta">
                        <h4>${escapeHtml(item.title)}</h4>
                        <p>${escapeHtml(item.caption)}</p>
                      </div>
                    </div>`;
                }
                if (item.type === 'image' && item.src) {
                  return `
                    <button type="button" class="pow-media-card pow-media-card--btn" data-media-type="image" data-media-src="${escapeHtml(item.src)}" data-media-title="${escapeHtml(item.title)}" data-media-caption="${escapeHtml(item.caption)}">
                      <div class="pow-media-frame">
                        <img src="${escapeHtml(encodePath(item.src))}" alt="${escapeHtml(item.title)}" loading="lazy" />
                        <span class="pow-zoom-badge">Expand ↗</span>
                      </div>
                      <div class="pow-media-meta">
                        <h4>${escapeHtml(item.title)}</h4>
                        <p>${escapeHtml(item.caption)}</p>
                      </div>
                    </button>`;
                }
                return `
                  <div class="pow-media-card pow-media-card--placeholder">
                    <div class="pow-media-placeholder-box">
                      <span>${ICONS.monitor}</span>
                      <strong>Real Demo / Screenshot Slot</strong>
                      <p>${escapeHtml(item.caption)}</p>
                    </div>
                    <div class="pow-media-meta">
                      <h4>${escapeHtml(item.title)}</h4>
                    </div>
                  </div>`;
              })
              .join('')}
          </div>
        </section>
      </article>
    `;

    // Wire interactive architecture node inspector
    stage.querySelectorAll('[data-arch-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nodeId = btn.getAttribute('data-arch-node');
        const node = project.architecture.nodes.find((n) => n.id === nodeId);
        if (!node) return;
        stage.querySelectorAll('[data-arch-node]').forEach((el) => el.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        const inspector = document.getElementById('pow-arch-inspector');
        if (inspector) inspector.innerHTML = renderArchInspector(node);
      });
    });

    // Wire expandable execution flow steps
    stage.querySelectorAll('[data-flow-idx]').forEach((stepBtn) => {
      stepBtn.addEventListener('click', () => {
        const isOpen = stepBtn.classList.toggle('is-open');
        stepBtn.setAttribute('aria-expanded', String(isOpen));
      });
    });

    // Wire scroll-to-architecture button
    stage.querySelector('[data-scroll-arch]')?.addEventListener('click', () => {
      document.getElementById('pow-sec-arch')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Wire image lightbox triggers
    stage.querySelectorAll('[data-media-src]').forEach((card) => {
      card.addEventListener('click', () => {
        openLightbox(
          card.getAttribute('data-media-type'),
          card.getAttribute('data-media-src'),
          card.getAttribute('data-media-title'),
          card.getAttribute('data-media-caption')
        );
      });
    });
  };

  const renderArchInspector = (node) => {
    if (!node) return '';
    return `
      <div class="pow-inspector-head">
        <span class="pow-inspector-badge">${escapeHtml(node.layer)}</span>
        <h4>${escapeHtml(node.label)}</h4>
      </div>
      <p class="pow-inspector-desc">${escapeHtml(node.responsibility)}</p>
      <div class="pow-inspector-grid">
        <div><span>INPUT</span><p>${escapeHtml(node.input)}</p></div>
        <div><span>PROCESSING</span><p>${escapeHtml(node.processing)}</p></div>
        <div><span>OUTPUT</span><p>${escapeHtml(node.output)}</p></div>
        <div><span>COMMUNICATES WITH</span><p>${escapeHtml(node.communicatesWith)}</p></div>
      </div>`;
  };

  const selectProject = (projectId, updateHash = false) => {
    const projects = window.POW_PROJECTS || [];
    const found = projects.find((p) => p.id === projectId) || projects[0];
    if (!found) return;
    activeProjectId = found.id;
    renderDirectory(projects, found.id, selectProject);
    renderCaseStudy(found);
    if (updateHash) {
      const targetHash = `#pow/${found.id}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
  };

  window.POWController = {
    open(projectId) {
      selectProject(projectId || activeProjectId, false);
    },
    getActiveId() {
      return activeProjectId;
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  });
})();

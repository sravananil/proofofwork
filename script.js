const startHeroMotion = async () => {
  const frame = document.querySelector('.portrait-frame');
  const colorImage = frame?.querySelector('.portrait-image--color');
  let reveal = null;

  if (frame && colorImage) {
    let monochromeImage;

    try {
      if (!colorImage.complete) {
        await new Promise((resolve, reject) => {
          colorImage.addEventListener('load', resolve, { once: true });
          colorImage.addEventListener('error', reject, { once: true });
        });
      }

      if (!colorImage.naturalWidth) throw new Error('Portrait image failed to load');

      monochromeImage = colorImage.cloneNode(false);
      monochromeImage.className = 'portrait-image portrait-image--monochrome';
      monochromeImage.alt = '';
      monochromeImage.setAttribute('aria-hidden', 'true');
      monochromeImage.src = colorImage.currentSrc || colorImage.src;
      frame.appendChild(monochromeImage);
      if (!monochromeImage.complete) {
        await new Promise((resolve, reject) => {
          monochromeImage.addEventListener('load', resolve, { once: true });
          monochromeImage.addEventListener('error', reject, { once: true });
        });
      }
      if (!monochromeImage.naturalWidth) throw new Error('Portrait overlay failed to load');

      const columns = 12;
      const rows = 8;
      const tileLayer = document.createElement('div');
      const cellWidth = frame.clientWidth / columns;
      const cellHeight = frame.clientHeight / rows;
      const gap = Math.max(2, frame.clientWidth * 0.0015);
      let finalTileDelay = 0;

      tileLayer.className = 'portrait-reveal-tiles';
      tileLayer.setAttribute('aria-hidden', 'true');

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const index = row * columns + column;
          const tile = document.createElement('span');
          const offsetX = column * cellWidth + gap / 2;
          const offsetY = row * cellHeight + gap / 2;
          const randomOrder = Math.abs(Math.sin((index + 1) * 12.9898) * 43758.5453) % 1;
          const delay = 0.36 + randomOrder * 2.3;

          tile.className = 'octagon-tile';
          tile.style.left = `${offsetX}px`;
          tile.style.top = `${offsetY}px`;
          tile.style.width = `${cellWidth - gap}px`;
          tile.style.height = `${cellHeight - gap}px`;
          tile.style.backgroundImage = `url("${colorImage.currentSrc}")`;
          tile.style.backgroundSize = `${frame.clientWidth}px ${frame.clientHeight}px`;
          tile.style.backgroundPosition = `-${offsetX}px -${offsetY}px`;
          tile.style.setProperty('--tile-delay', `${delay}s`);
          tileLayer.appendChild(tile);
          finalTileDelay = Math.max(finalTileDelay, delay);
        }
      }

      frame.appendChild(tileLayer);
      frame.classList.add('is-revealing');
      reveal = { monochromeImage, tileLayer, finalTileDelay };
    } catch {
      monochromeImage?.remove();
    }
  }

  document.querySelectorAll('.social-link').forEach((link, index) => {
    link.style.setProperty('--social-delay', `${4.35 + index * 0.09}s`);
  });

  document.body.classList.add('motion-enabled', 'motion-started');

  if (reveal) {
    window.setTimeout(() => {
      frame.classList.add('reveal-completing');
      window.setTimeout(() => {
        reveal.monochromeImage.remove();
        reveal.tileLayer.remove();
        frame.classList.remove('is-revealing', 'reveal-completing');
      }, 760);
    }, reveal.finalTileDelay * 1000 + 520);
  }
};

const DEFAULT_LEETCODE_DATA = {
  username: 'CAnilkumar',
  profileUrl: 'https://leetcode.com/u/CAnilkumar/',
  updatedAt: '2026-12-13T14:55:00.000Z',
  totalSolved: 87,
  totalQuestions: 4142,
  easySolved: 64,
  easyTotal: 980,
  mediumSolved: 20,
  mediumTotal: 2162,
  hardSolved: 3,
  hardTotal: 1000,
  ranking: 1942563,
  streak: 7,
  totalActiveDays: 61,
  contest: { attended: 3, rating: 1388 },
  submissionCalendar: {
    1765929600: 1, 1766188800: 1, 1766275200: 1, 1766361600: 3, 1766534400: 1,
    1766707200: 1, 1766793600: 1, 1766880000: 1, 1766966400: 2, 1767052800: 4,
    1767225600: 1, 1767312000: 2, 1767830400: 4, 1768521600: 1, 1768694400: 1,
    1768780800: 1, 1769040000: 1, 1769212800: 1, 1769385600: 1, 1769817600: 1,
    1771200000: 1, 1772236800: 1, 1773360000: 1, 1773792000: 4, 1773878400: 1,
    1775088000: 1, 1775174400: 3, 1778457600: 1, 1778716800: 2, 1778803200: 1,
    1779062400: 1, 1781136000: 1, 1781568000: 1, 1781654400: 3, 1781740800: 3,
    1781913600: 3, 1782000000: 3, 1782086400: 3, 1782172800: 1, 1782259200: 2,
    1782345600: 3, 1782432000: 2, 1782604800: 1, 1783036800: 1, 1783382400: 1,
    1784073600: 2, 1784419200: 2, 1784764800: 1, 1784937600: 1, 1786147200: 1,
    1786924800: 3, 1787097600: 3, 1787184000: 4, 1787443200: 3, 1794700800: 2,
    1794787200: 2, 1794960000: 2, 1795046400: 2, 1796860800: 3, 1797033600: 1,
    1797120000: 1
  },
  recentSubmissions: [
    { title: 'Longest Substring Without Repeating Characters', titleSlug: 'longest-substring-without-repeating-characters', timestamp: '1797137570' },
    { title: 'K-Step Array Simulation', titleSlug: 'k-step-array-simulation', timestamp: '1797086466' },
    { title: 'Plus One', titleSlug: 'plus-one', timestamp: '1796913002' },
    { title: 'Valid Parentheses', titleSlug: 'valid-parentheses', timestamp: '1796912190' },
    { title: 'Two Sum', titleSlug: 'two-sum', timestamp: '1796910602' },
    { title: 'Longest Consecutive Sequence', titleSlug: 'longest-consecutive-sequence', timestamp: '1795100407' }
  ]
};

const renderLeetCodeDashboard = (data, sourceLabel) => {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  const totalQuestions = data.totalQuestions || 4142;
  const easyTotal = data.easyTotal || 980;
  const mediumTotal = data.mediumTotal || 2162;
  const hardTotal = data.hardTotal || 1000;

  setText('lc-total-solved', Number(data.totalSolved || 0).toLocaleString());
  setText('lc-total-questions', `of ${Number(totalQuestions).toLocaleString()} total problems`);

  if (typeof data.totalActiveDays === 'number' && data.totalActiveDays > 0) {
    setText('lc-active-days', `${data.totalActiveDays} Days`);
  }
  if (typeof data.streak === 'number' && data.streak > 0) {
    setText('lc-streak', `Max streak: ${data.streak} days`);
  }
  if (typeof data.ranking === 'number' && data.ranking > 0) {
    setText('lc-ranking', `#${Number(data.ranking).toLocaleString()}`);
  }
  if (data.contest && typeof data.contest.rating === 'number' && data.contest.rating > 0) {
    setText('lc-contest-rating', Number(data.contest.rating).toLocaleString());
    setText('lc-contest-meta', `${data.contest.attended || 0} rated contests attended`);
  }

  setText('lc-easy-count', `${data.easySolved}/${easyTotal}`);
  setText('lc-medium-count', `${data.mediumSolved}/${mediumTotal}`);
  setText('lc-hard-count', `${data.hardSolved}/${hardTotal}`);
  setText('lc-ring-solved', Number(data.totalSolved || 0).toLocaleString());
  setText('lc-ring-total', `/${totalQuestions}`);

  const arcLen = 263.89;
  const fullCirc = 351.86;
  const easyArc = Math.max(6, (data.easySolved / totalQuestions) * arcLen * 2.2);
  const medArc = Math.max(4, (data.mediumSolved / totalQuestions) * arcLen * 2.2);
  const hardArc = Math.max(3, (data.hardSolved / totalQuestions) * arcLen * 2.2);
  const scaleFactor = (easyArc + medArc + hardArc) > arcLen ? arcLen / (easyArc + medArc + hardArc) : 1;
  const eLen = easyArc * scaleFactor;
  const mLen = medArc * scaleFactor;
  const hLen = hardArc * scaleFactor;
  const gap = 8;

  const setRingSeg = (id, len, offset) => {
    const seg = document.getElementById(id);
    if (!seg) return;
    seg.style.strokeDasharray = `${Math.max(1, len).toFixed(2)} ${fullCirc}`;
    seg.style.strokeDashoffset = `${(-offset).toFixed(2)}`;
  };
  setRingSeg('lc-ring-easy', eLen, 0);
  setRingSeg('lc-ring-medium', mLen, eLen + gap);
  setRingSeg('lc-ring-hard', hLen, eLen + gap + mLen + gap);

  if (data.updatedAt) {
    const updatedDate = new Date(data.updatedAt);
    if (!Number.isNaN(updatedDate.getTime())) {
      setText(
        'lc-last-updated',
        `${sourceLabel} • ${updatedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
      );
    }
  }

  const heatmapEl = document.getElementById('lc-heatmap');
  if (heatmapEl && data.submissionCalendar) {
    const cal = data.submissionCalendar;
    const timestamps = Object.keys(cal).map(Number).filter((n) => !Number.isNaN(n));
    const latestDayTs = timestamps.length ? Math.max(...timestamps) : Math.floor(Date.now() / 1000);
    const latestDate = new Date(Math.floor(latestDayTs / 86400) * 86400 * 1000);
    const endYear = latestDate.getUTCFullYear();
    const endMonth = latestDate.getUTCMonth();

    const startMonthDate = new Date(Date.UTC(endYear - 1, endMonth, 1));
    const totalYearSubmissions = Object.entries(cal).reduce((sum, [tsStr, cnt]) => {
      const tsMs = Number(tsStr) * 1000;
      if (tsMs >= startMonthDate.getTime() && tsMs <= latestDate.getTime() + 86400000) {
        return sum + Number(cnt || 0);
      }
      return sum;
    }, 0);

    setText('lc-year-submissions', Number(totalYearSubmissions).toLocaleString());
    if (typeof data.totalActiveDays === 'number' && data.totalActiveDays > 0) {
      setText('lc-cal-active-days', String(data.totalActiveDays));
    }
    if (typeof data.streak === 'number' && data.streak > 0) {
      setText('lc-cal-streak', String(data.streak));
    }

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    heatmapEl.innerHTML = '';

    for (let offset = 0; offset <= 12; offset += 1) {
      const monthStart = new Date(Date.UTC(endYear - 1, endMonth + offset, 1));
      const y = monthStart.getUTCFullYear();
      const m = monthStart.getUTCMonth();
      const daysInMonth = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      const firstWeekday = monthStart.getUTCDay();

      const monthBox = document.createElement('div');
      monthBox.className = 'lc-cal-month';

      const grid = document.createElement('div');
      grid.className = 'lc-cal-month-grid';

      for (let s = 0; s < firstWeekday; s += 1) {
        const spacer = document.createElement('span');
        spacer.className = 'lc-heat-cell is-spacer';
        grid.appendChild(spacer);
      }

      for (let day = 1; day <= daysInMonth; day += 1) {
        const dayDate = new Date(Date.UTC(y, m, day));
        if (offset === 12 && dayDate.getTime() > latestDate.getTime()) break;
        const dayTs = Math.floor(dayDate.getTime() / 1000);
        const count = Number(cal[dayTs] || cal[String(dayTs)] || 0);
        const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : 3;

        const cell = document.createElement('span');
        cell.className = `lc-heat-cell lvl-${level}`;
        const labelDate = dayDate.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC'
        });
        cell.title = `${labelDate}: ${count} submission${count === 1 ? '' : 's'}`;
        grid.appendChild(cell);
      }

      const label = document.createElement('span');
      label.className = 'lc-cal-month-label';
      label.textContent = monthNames[m];

      monthBox.append(grid, label);
      heatmapEl.appendChild(monthBox);
    }
  }

  const recentEl = document.getElementById('lc-recent-list');
  if (recentEl && Array.isArray(data.recentSubmissions) && data.recentSubmissions.length) {
    recentEl.innerHTML = '';
    data.recentSubmissions.slice(0, 6).forEach((item) => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `https://leetcode.com/problems/${encodeURIComponent(item.titleSlug)}/`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      const badge = document.createElement('span');
      badge.className = 'lc-ac-badge';
      badge.textContent = 'AC';

      const title = document.createElement('span');
      title.className = 'lc-ac-title';
      title.textContent = item.title;

      const dateSpan = document.createElement('span');
      dateSpan.className = 'lc-ac-date';
      const tsNum = Number(item.timestamp);
      dateSpan.textContent = Number.isNaN(tsNum)
        ? ''
        : new Date(tsNum * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

      link.append(badge, title, dateSpan);
      li.appendChild(link);
      recentEl.appendChild(li);
    });
  }
};

const initLeetCodeLive = async () => {
  if (!document.getElementById('leetcode')) return;

  let currentData = { ...DEFAULT_LEETCODE_DATA };
  try {
    const cached = localStorage.getItem('lc_stats_CAnilkumar');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && typeof parsed.totalSolved === 'number' && parsed.totalSolved >= currentData.totalSolved) {
        currentData = { ...currentData, ...parsed };
      }
    }
  } catch {
    // Ignore storage access errors
  }

  renderLeetCodeDashboard(currentData, 'Synced via LeetCode');

  if (window.location.protocol !== 'file:') {
    try {
      const localRes = await fetch('assets/leetcode.json', { cache: 'no-store' });
      if (localRes.ok) {
        const localJson = await localRes.json();
        if (localJson && typeof localJson.totalSolved === 'number' && localJson.totalSolved >= currentData.totalSolved) {
          currentData = { ...currentData, ...localJson };
          renderLeetCodeDashboard(currentData, 'GitHub Sync');
        }
      }
    } catch {
      // Fallback to embedded snapshot
    }
  }

  try {
    const liveRes = await fetch('https://leetcode-api-faisalshohag.vercel.app/CAnilkumar');
    if (liveRes.ok) {
      const live = await liveRes.json();
      if (live && typeof live.totalSolved === 'number' && live.totalSolved >= currentData.totalSolved) {
        const accepted = Array.isArray(live.recentSubmissions)
          ? live.recentSubmissions.filter((s) => s.statusDisplay === 'Accepted')
          : [];
        const calendarEntries = live.submissionCalendar || currentData.submissionCalendar;
        const activeDaysCount = calendarEntries ? Object.keys(calendarEntries).length : currentData.totalActiveDays;

        currentData = {
          ...currentData,
          updatedAt: new Date().toISOString(),
          totalSolved: live.totalSolved,
          totalQuestions: live.totalQuestions || currentData.totalQuestions,
          easySolved: live.easySolved ?? currentData.easySolved,
          easyTotal: live.totalEasy || currentData.easyTotal,
          mediumSolved: live.mediumSolved ?? currentData.mediumSolved,
          mediumTotal: live.totalMedium || currentData.mediumTotal,
          hardSolved: live.hardSolved ?? currentData.hardSolved,
          hardTotal: live.totalHard || currentData.hardTotal,
          ranking: live.ranking || currentData.ranking,
          totalActiveDays: Math.max(activeDaysCount, currentData.totalActiveDays || 0),
          submissionCalendar: calendarEntries,
          recentSubmissions: accepted.length ? accepted : currentData.recentSubmissions,
        };
        renderLeetCodeDashboard(currentData, 'Live API');
        try {
          localStorage.setItem('lc_stats_CAnilkumar', JSON.stringify(currentData));
        } catch {
          // Ignore storage quota errors
        }
      }
    }
  } catch {
    // Keep synced/cached stats if live proxy is unavailable
  }
};

const initCredentialsTabs = () => {
  const board = document.querySelector('.cred-board');
  const tabs = document.querySelectorAll('.cred-tab');
  if (!board || !tabs.length) return;

  const setView = (view) => {
    board.setAttribute('data-cred-view', view);
    const simsPanel = board.querySelector('.cred-panel--sims');
    if (simsPanel) {
      simsPanel.hidden = view !== 'simulations' && view !== 'all';
    }
    const activeTabName = view === 'all' ? 'certifications' : view;
    tabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-cred-tab') === activeTabName;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-cred-tab');
      if (target) setView(target);
    });
  });

  board.querySelectorAll('[data-cred-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-cred-action');
      if (action === 'show-all') {
        const current = board.getAttribute('data-cred-view');
        setView(current === 'all' ? 'certifications' : 'all');
      } else if (action) {
        setView(action);
      }
    });
  });
};

const initThemeToggle = () => {
  const btn = document.querySelector('.theme-button');
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem('cak_theme');
    if (saved === 'dark') {
      root.setAttribute('data-theme', 'dark');
    }
  } catch {
    // Ignore storage restriction
  }
  btn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (next === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('cak_theme', next);
    } catch {
      // Ignore storage restriction
    }
  });
};

const initPageRouter = () => {
  const homeView = document.getElementById('home-view');
  const powView = document.getElementById('pow-view');
  const recruiterView = document.getElementById('recruiter-view');
  const homeNav = document.querySelector('.main-nav [data-nav-view="home"]');
  const powNav = document.querySelector('.main-nav [data-nav-view="pow"]');
  const recNav = document.querySelector('.topbar-actions [data-nav-view="recruiter"]');
  if (!homeView || !powView) return;

  const setActiveNav = (mode) => {
    homeNav?.classList.toggle('active', mode === 'home');
    powNav?.classList.toggle('active', mode === 'pow');
    recNav?.classList.toggle('is-active', mode === 'recruiter');
  };

  const highlightTargets = (selector) => {
    if (!selector) return;
    document.querySelectorAll('.is-agent-highlight').forEach((el) => el.classList.remove('is-agent-highlight'));
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((el) => el.classList.add('is-agent-highlight'));
    setTimeout(() => {
      nodes.forEach((el) => el.classList.remove('is-agent-highlight'));
    }, 2800);
  };

  const applyRoute = (pendingHighlight = null) => {
    const hash = (window.location.hash || '#home').toLowerCase();
    if (hash === '#pow' || hash.startsWith('#pow/')) {
      const slug = hash.startsWith('#pow/') ? hash.slice(5) : '';
      homeView.hidden = true;
      if (recruiterView) recruiterView.hidden = true;
      powView.hidden = false;
      setActiveNav('pow');
      window.POWController?.open(slug);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }

    if (hash === '#recruiter' && recruiterView) {
      homeView.hidden = true;
      powView.hidden = true;
      recruiterView.hidden = false;
      setActiveNav('recruiter');
      window.RecruiterViewController?.mount();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }

    powView.hidden = true;
    if (recruiterView) recruiterView.hidden = true;
    homeView.hidden = false;
    setActiveNav('home');

    if (hash && hash !== '#home') {
      const targetEl = document.querySelector(hash);
      if (!targetEl) return false;
      requestAnimationFrame(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (pendingHighlight) highlightTargets(pendingHighlight);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return true;
  };

  window.PortfolioNav = {
    navigate(target, highlightSelector) {
      if (!target || typeof target !== 'string') return false;
      if (!target.startsWith('#')) return false;
      if (window.location.hash.toLowerCase() === target.toLowerCase()) {
        return applyRoute(highlightSelector);
      }
      window.__pendingNavHighlight = highlightSelector || null;
      window.location.hash = target;
      return true;
    }
  };

  document.querySelectorAll('.main-nav a, .connect-button, .recruiter-nav-pill').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      if (href === '#pow' || href === '#recruiter') {
        event.preventDefault();
        if (window.location.hash.toLowerCase().startsWith(href)) {
          applyRoute();
        } else {
          window.location.hash = href;
        }
        return;
      }
      if (!powView.hidden || (recruiterView && !recruiterView.hidden)) {
        event.preventDefault();
        window.location.hash = href;
      }
    });
  });

  window.addEventListener('hashchange', () => {
    const hl = window.__pendingNavHighlight || null;
    window.__pendingNavHighlight = null;
    applyRoute(hl);
  });
  document.querySelector('.primary-cta')?.addEventListener('click', () => {
    window.location.hash = '#pow';
  });
  applyRoute();
};

const initContactForm = () => {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('caller-name')?.value.trim() || '';
    const email = document.getElementById('caller-email')?.value.trim() || '';
    const role = document.getElementById('caller-role')?.value.trim() || '';
    const purpose = document.getElementById('inquiry-type')?.value.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('specs-message')?.value.trim() || '';

    const subject = encodeURIComponent(`[Portfolio] ${purpose} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nRole / Company: ${role}\nPurpose: ${purpose}\n\nMessage:\n${message}`
    );
    const mailtoUrl = `mailto:sravananil75@gmail.com?subject=${subject}&body=${body}`;

    feedback.innerHTML = `Thanks, ${name.replaceAll('<', '&lt;')}! Opening your email client to send directly to <a href="${mailtoUrl}">sravananil75@gmail.com</a>.`;
    feedback.hidden = false;
    window.location.href = mailtoUrl;
  });
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initPageRouter();
  initContactForm();
  void initLeetCodeLive();
  initCredentialsTabs();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    void startHeroMotion();
  }

  const skillsSection = document.querySelector('.skills-section');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (skillsSection) {
    const revealSkills = () => {
      const rect = skillsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight + 220 && rect.bottom > 80) {
        skillsSection.classList.add('is-visible');
        window.removeEventListener('scroll', revealSkills);
        window.removeEventListener('resize', revealSkills);
        return true;
      }
      return false;
    };

    if (reducedMotion) {
      skillsSection.classList.add('is-visible');
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              skillsSection.classList.add('is-visible');
              revealObserver.disconnect();
              window.removeEventListener('scroll', revealSkills);
              window.removeEventListener('resize', revealSkills);
            }
          });
        },
        { threshold: 0.18 }
      );

      revealObserver.observe(skillsSection);
      revealSkills();
      window.addEventListener('scroll', revealSkills, { passive: true });
      window.addEventListener('resize', revealSkills);
    }
  }

  const dropdown = document.querySelector('.nav-dropdown');

  if (!dropdown) return;

  const trigger = dropdown.querySelector('.dropdown-trigger');

  const updateTooltip = (visible) => {
    const tooltip = dropdown.querySelector('.tooltip');
    if (!tooltip) return;
    tooltip.style.opacity = visible ? '1' : '0';
    tooltip.style.visibility = visible ? 'visible' : 'hidden';
    tooltip.style.transform = visible ? 'translate(-50%, 0)' : 'translate(-50%, 12px)';
    if (trigger) trigger.setAttribute('aria-expanded', String(visible));
  };

  dropdown.addEventListener('mouseenter', () => updateTooltip(true));
  dropdown.addEventListener('mouseleave', () => updateTooltip(false));
  dropdown.addEventListener('focusin', () => updateTooltip(true));
  dropdown.addEventListener('focusout', (event) => {
    if (!dropdown.contains(event.relatedTarget)) updateTooltip(false);
  });

  trigger?.addEventListener('click', () => {
    updateTooltip(false);
  });
});

/* Dedicated Recruiter Intelligence View (#recruiter)
 * Presents candidate evidence overview, Skill -> Project matrix, and interactive JD Analyzer.
 */
(() => {
  const escapeHtml = (value) =>
    String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const renderRecruiterView = () => {
    const host = document.getElementById('recruiter-view');
    const kb = window.PortfolioKB;
    const engine = window.RecruiterEngine;
    if (!host || !kb || !engine || host.dataset.rendered === 'true') return;
    host.dataset.rendered = 'true';

    const p = kb.profile;
    const projects = kb.getProjects();
    const skillIndex = Array.from(kb.getSkillIndex().values()).filter((s) => s.projects.length > 0);

    host.innerHTML = `
      <div class="rec-container">
        <div class="rec-head">
          <div>
            <div class="section-kicker">
              <span class="kicker-line"></span>
              <span>RECRUITER INTELLIGENCE • EVIDENCE EVALUATION</span>
            </div>
            <h1 class="pow-main-title">RECRUITER VIEW</h1>
            <p class="pow-main-subtitle">30-second technical summary, verifiable Skill → Project evidence, and a deterministic Job Description Analyzer.</p>
          </div>
          <div class="rec-quick-actions">
            <a class="pow-btn pow-btn--primary" href="${escapeHtml(p.resumePath)}" download="${escapeHtml(p.resumeFilename)}">Download Resume ↓</a>
            <a class="pow-btn pow-btn--ghost" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a class="pow-btn pow-btn--ghost" href="${escapeHtml(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <button type="button" class="pow-btn pow-btn--ghost" id="rec-ask-ai-btn">Ask Recruiter AI</button>
          </div>
        </div>

        <section class="rec-summary-grid">
          <article class="rec-card">
            <span class="rec-card-kicker">CANDIDATE SNAPSHOT</span>
            <h2>${escapeHtml(p.name)}</h2>
            <p class="rec-card-lead">${escapeHtml(p.degree)} at ${escapeHtml(p.college)} (${escapeHtml(p.graduation)}, CGPA ${escapeHtml(p.cgpa)}).</p>
            <div class="rec-target-roles">
              <strong>Target Roles</strong>
              <ul>
                ${p.targetRoles.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
              </ul>
            </div>
            <div class="rec-contact-strip">
              <a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
              <span>•</span>
              <span>${escapeHtml(p.phone)}</span>
              <span>•</span>
              <a href="#contact" data-rec-nav="#contact">Contact Form →</a>
            </div>
          </article>

          <article class="rec-card">
            <span class="rec-card-kicker">VERIFIED EVIDENCE AT A GLANCE</span>
            <div class="rec-stats-row">
              <div><strong>${projects.length}</strong><span>Documented POW Projects</span></div>
              <div><strong>7+</strong><span>Industry Certifications</span></div>
              <div><strong>4</strong><span>Forage Job Simulations</span></div>
              <div><strong>87+</strong><span>LeetCode Solved (@CAnilkumar)</span></div>
            </div>
            <div class="rec-top-projects">
              <strong>Flagship &amp; Core Repositories</strong>
              <div class="rec-mini-proj-list">
                ${projects
                  .slice(0, 4)
                  .map(
                    (pr) => `
                  <button type="button" class="rec-mini-proj" data-rec-nav="#pow/${escapeHtml(pr.id)}">
                    <span><strong>${escapeHtml(pr.name)}</strong> — ${escapeHtml(pr.shortDesc)}</span>
                    <span>Inspect POW →</span>
                  </button>`
                  )
                  .join('')}
              </div>
            </div>
          </article>
        </section>

        <section class="rec-jd-section" id="rec-jd-analyzer">
          <div class="rec-jd-head">
            <div>
              <span class="rec-card-kicker">DETERMINISTIC JOB DESCRIPTION ANALYZER (NO EXTERNAL AI)</span>
              <h3>Compare a Job Description Against Anil’s Demonstrated Evidence</h3>
              <p>Paste a job description to see which skills are backed by implemented projects, which appear only in simulations/certifications, and which are not yet demonstrated.</p>
            </div>
            <div class="rec-sample-btns">
              <span>Try Sample JD:</span>
              <button type="button" class="rec-sample-btn" data-sample="backend">Backend Python</button>
              <button type="button" class="rec-sample-btn" data-sample="ai">AI Systems Intern</button>
              <button type="button" class="rec-sample-btn" data-sample="fullstack">Full-Stack React + FastAPI</button>
            </div>
          </div>

          <div class="rec-jd-input-wrap">
            <textarea id="rec-jd-input" rows="5" placeholder="Paste job description requirements here (e.g., Python, FastAPI, PostgreSQL, Redis, React, TypeScript, Docker, Kubernetes...)"></textarea>
            <div class="rec-jd-controls">
              <button type="button" class="pow-btn pow-btn--primary" id="rec-analyze-btn">Analyze Alignment →</button>
              <button type="button" class="pow-btn pow-btn--ghost" id="rec-clear-btn">Clear</button>
            </div>
          </div>

          <div id="rec-jd-results" class="rec-jd-results" aria-live="polite">
            <div class="rec-empty-state">Paste a job description above or click a sample JD to generate an evidence-backed alignment report.</div>
          </div>
        </section>

        <section class="rec-matrix-section">
          <div class="rec-jd-head">
            <div>
              <span class="rec-card-kicker">PROOF-OF-WORK FIRST</span>
              <h3>Skill → Project Evidence Map</h3>
              <p>Every skill below links directly to the project case study and repository where it was implemented.</p>
            </div>
          </div>
          <div class="rec-skill-matrix">
            ${skillIndex
              .slice(0, 12)
              .map(
                (sk) => `
              <div class="rec-skill-box">
                <div class="rec-skill-box-head">
                  <strong>${escapeHtml(sk.label)}</strong>
                  <span>${escapeHtml(sk.category)}</span>
                </div>
                <div class="rec-skill-links">
                  ${sk.projects
                    .map(
                      (pr) => `
                    <button type="button" class="rec-evidence-chip" data-rec-nav="#pow/${escapeHtml(pr.id)}" title="${escapeHtml(pr.techRole)}">
                      ${escapeHtml(pr.name)} ↗
                    </button>`
                    )
                    .join('')}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </section>
      </div>
    `;

    const jdInput = document.getElementById('rec-jd-input');
    const resultsEl = document.getElementById('rec-jd-results');

    const renderAnalysis = (text) => {
      const res = engine.analyze(text);
      if (res.error) {
        resultsEl.innerHTML = `<div class="rec-error-state">${escapeHtml(res.error)}</div>`;
        return;
      }

      resultsEl.innerHTML = `
        <div class="rec-verdict rec-verdict--${escapeHtml(res.verdictTone)}">
          <div>
            <span class="rec-verdict-kicker">RULE-BASED SUITABILITY ASSESSMENT</span>
            <h4>${escapeHtml(res.verdict)}</h4>
            <p>${escapeHtml(res.explanation)}</p>
          </div>
          <div class="rec-verdict-counts">
            <span><strong>${res.demonstrated.length}</strong> Demonstrated</span>
            <span><strong>${res.related.length}</strong> Partial / Cert</span>
            <span><strong>${res.missing.length}</strong> Not Demonstrated</span>
          </div>
        </div>

        <div class="rec-eval-columns">
          <div class="rec-eval-col">
            <h5 class="tone-good">Demonstrated Skills (${res.demonstrated.length})</h5>
            ${
              res.demonstrated.length
                ? res.demonstrated
                    .map(
                      (item) => `
                  <div class="rec-eval-item">
                    <strong>${escapeHtml(item.label)}</strong>
                    <p>${escapeHtml(item.note)}</p>
                    <div class="rec-eval-actions">
                      ${item.projects
                        .map(
                          (pr) => `<button type="button" class="rec-evidence-chip" data-rec-nav="#pow/${escapeHtml(pr.id)}">Explore ${escapeHtml(pr.name)} →</button>`
                        )
                        .join('')}
                    </div>
                  </div>`
                    )
                    .join('')
                : '<p class="rec-none">No direct project matches found for the parsed requirements.</p>'
            }
          </div>

          <div class="rec-eval-col">
            <h5 class="tone-partial">Related / Partial Evidence (${res.related.length})</h5>
            ${
              res.related.length
                ? res.related
                    .map(
                      (item) => `
                  <div class="rec-eval-item">
                    <strong>${escapeHtml(item.label)}</strong>
                    <span class="rec-badge-sub">${escapeHtml(item.evidenceType)}</span>
                    <p>${escapeHtml(item.note)}</p>
                  </div>`
                    )
                    .join('')
                : '<p class="rec-none">None in this category.</p>'
            }
          </div>

          <div class="rec-eval-col">
            <h5 class="tone-gap">Not Yet Demonstrated (${res.missing.length})</h5>
            ${
              res.missing.length
                ? res.missing
                    .map(
                      (item) => `
                  <div class="rec-eval-item is-gap">
                    <strong>${escapeHtml(item.label)}</strong>
                    <p>${escapeHtml(item.note)}</p>
                  </div>`
                    )
                    .join('')
                : '<p class="rec-none">No unrepresented JD technologies detected from the matched list.</p>'
            }
          </div>
        </div>

        ${
          res.relevantProjects.length
            ? `
          <div class="rec-matched-projects">
            <h5>Relevant Projects Ranked by Requirement Overlap</h5>
            <div class="rec-matched-grid">
              ${res.relevantProjects
                .slice(0, 4)
                .map(
                  ({ project, matchedSkills }) => `
                <div class="rec-matched-card">
                  <div class="rec-matched-head">
                    <strong>${escapeHtml(project.name)}</strong>
                    <span>${matchedSkills.length} match(es)</span>
                  </div>
                  <p>${escapeHtml(project.tagline)}</p>
                  <div class="rec-matched-tags">${matchedSkills.map((m) => `<span>${escapeHtml(m)}</span>`).join('')}</div>
                  <div class="rec-matched-links">
                    <button type="button" class="rec-evidence-chip" data-rec-nav="#pow/${escapeHtml(project.id)}">Open Case Study →</button>
                    <a class="rec-ext-link" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>`
            : ''
        }
      `;

      wireNavButtons(resultsEl);
    };

    const wireNavButtons = (scope) => {
      scope.querySelectorAll('[data-rec-nav]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const target = btn.getAttribute('data-rec-nav');
          if (window.PortfolioNav?.navigate) {
            window.PortfolioNav.navigate(target);
          } else {
            window.location.hash = target;
          }
        });
      });
    };

    wireNavButtons(host);

    host.querySelectorAll('[data-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-sample');
        if (jdInput && engine.samples[key]) {
          jdInput.value = engine.samples[key];
          renderAnalysis(jdInput.value);
        }
      });
    });

    document.getElementById('rec-analyze-btn')?.addEventListener('click', () => {
      renderAnalysis(jdInput?.value || '');
    });

    document.getElementById('rec-clear-btn')?.addEventListener('click', () => {
      if (jdInput) jdInput.value = '';
      resultsEl.innerHTML = '<div class="rec-empty-state">Paste a job description above or click a sample JD to generate an evidence-backed alignment report.</div>';
    });

    document.getElementById('rec-ask-ai-btn')?.addEventListener('click', () => {
      window.CAKAgentUI?.open('recruiter');
    });
  };

  window.RecruiterViewController = {
    mount: renderRecruiterView
  };

  document.addEventListener('DOMContentLoaded', renderRecruiterView);
})();

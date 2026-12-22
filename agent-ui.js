/* CAK AI Assistant Floating Widget & Mascot UI
 * Connects lifecycle events (thinking -> searching -> processing -> success/permission/apologetic/sleeping)
 * cleanly to window.CAKEmotionController and window.CAKAgentEngine.
 */
(() => {
  const escapeHtml = (value) =>
    String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const formatMessageText = (text) =>
    escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');

  const mountAgentWidget = () => {
    if (document.getElementById('cak-agent-root')) return;
    const emotions = window.CAKEmotionController;
    const engine = window.CAKAgentEngine;
    if (!emotions || !engine) return;

    emotions.preload();

    const root = document.createElement('div');
    root.id = 'cak-agent-root';
    root.className = 'cak-agent-root';
    root.innerHTML = `
      <div class="cak-chat-panel" id="cak-chat-panel" hidden role="dialog" aria-label="CAK Portfolio AI Assistant">
        <header class="cak-chat-header">
          <div class="cak-mascot-wrap">
            <img id="cak-header-mascot" class="cak-mascot-img" src="${emotions.getAssetPath('happy')}" alt="CAK AI Mascot" />
            <span class="cak-status-dot" aria-hidden="true"></span>
          </div>
          <div class="cak-header-meta">
            <div class="cak-title-row">
              <strong>CAK Portfolio AI</strong>
              <span class="cak-emotion-pill" id="cak-emotion-pill">happy</span>
            </div>
            <span class="cak-status-text" id="cak-status-text">Ready to help</span>
          </div>
          <div class="cak-header-actions">
            <button type="button" class="cak-mode-toggle" id="cak-mode-toggle" title="Switch between Visitor and Recruiter Assistant mode">Visitor</button>
            <button type="button" class="cak-icon-btn" id="cak-minimize-btn" aria-label="Minimize assistant">—</button>
          </div>
        </header>

        <div class="cak-messages" id="cak-messages" aria-live="polite"></div>

        <div class="cak-suggestions" id="cak-suggestions"></div>

        <form class="cak-composer" id="cak-composer">
          <input id="cak-input" type="text" placeholder="Ask about projects, Python, React, or navigate..." autocomplete="off" />
          <button type="submit" aria-label="Send message">→</button>
        </form>
      </div>

      <div class="cak-launcher-wrap">
        <button type="button" class="cak-launcher" id="cak-launcher" aria-expanded="false" aria-label="Ask AI">
          <span class="cak-launcher-avatar">
            <img id="cak-launcher-mascot" class="cak-mascot-img" src="${emotions.getAssetPath('happy')}" alt="CAK AI Mascot" />
          </span>
          <span class="cak-launcher-dot" aria-hidden="true"></span>
        </button>
        <span class="cak-hover-label" aria-hidden="true">ask ai</span>
      </div>
    `;

    document.body.appendChild(root);

    const panel = document.getElementById('cak-chat-panel');
    const launcher = document.getElementById('cak-launcher');
    const minBtn = document.getElementById('cak-minimize-btn');
    const modeBtn = document.getElementById('cak-mode-toggle');
    const messagesEl = document.getElementById('cak-messages');
    const suggestionsEl = document.getElementById('cak-suggestions');
    const form = document.getElementById('cak-composer');
    const input = document.getElementById('cak-input');
    const headerMascot = document.getElementById('cak-header-mascot');
    const launcherMascot = document.getElementById('cak-launcher-mascot');
    const emotionPill = document.getElementById('cak-emotion-pill');
    const statusText = document.getElementById('cak-status-text');

    // Subscribe Mascot UI elements to centralized emotion controller
    const applyMascotImg = (imgEl, src) => {
      if (!imgEl || imgEl.getAttribute('src') === src) return;
      imgEl.classList.add('is-swapping');
      imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = emotions.getAssetPath('happy');
      };
      imgEl.src = src;
      requestAnimationFrame(() => {
        setTimeout(() => imgEl.classList.remove('is-swapping'), 140);
      });
    };

    emotions.subscribe((state, assetSrc) => {
      applyMascotImg(headerMascot, assetSrc);
      applyMascotImg(launcherMascot, assetSrc);
      if (emotionPill) emotionPill.textContent = state.emotion;
      if (statusText) statusText.textContent = state.status;
    });

    const renderSuggestions = (items) => {
      if (!suggestionsEl) return;
      if (!items || !items.length) {
        suggestionsEl.innerHTML = '';
        return;
      }
      suggestionsEl.innerHTML = items
        .map((s) => `<button type="button" class="cak-chip" data-prompt="${escapeHtml(s.prompt)}">${escapeHtml(s.label)}</button>`)
        .join('');
      suggestionsEl.querySelectorAll('[data-prompt]').forEach((btn) => {
        btn.addEventListener('click', () => handleUserMessage(btn.getAttribute('data-prompt')));
      });
    };

    const appendMessage = (role, htmlContent, extraNode = null) => {
      if (!messagesEl) return null;
      const bubble = document.createElement('div');
      bubble.className = `cak-msg cak-msg--${role}`;
      bubble.innerHTML = `<div class="cak-msg-body">${htmlContent}</div>`;
      if (extraNode) bubble.appendChild(extraNode);
      messagesEl.appendChild(bubble);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return bubble;
    };

    const executeAction = (action) => {
      if (!action) return true;
      if (action.type === 'navigate') {
        if (window.PortfolioNav?.navigate) {
          return window.PortfolioNav.navigate(action.target, action.highlight);
        }
        window.location.hash = action.target;
        return true;
      }
      if (action.type === 'external' && action.url) {
        window.open(action.url, '_blank', 'noopener,noreferrer');
        return true;
      }
      return false;
    };

    const buildPermissionCard = (perm) => {
      const card = document.createElement('div');
      card.className = 'cak-perm-card';
      card.innerHTML = `
        <strong>${escapeHtml(perm.title)}</strong>
        <p>${escapeHtml(perm.description)}</p>
        <div class="cak-perm-actions">
          <button type="button" class="cak-perm-allow">Allow Download</button>
          <button type="button" class="cak-perm-deny">Cancel</button>
        </div>
      `;

      const allowBtn = card.querySelector('.cak-perm-allow');
      const denyBtn = card.querySelector('.cak-perm-deny');

      allowBtn?.addEventListener('click', () => {
        const token = emotions.nextToken();
        allowBtn.disabled = true;
        denyBtn.disabled = true;
        emotions.setState('permission_granted', 'Permission granted — preparing download...', { token });

        setTimeout(() => {
          if (emotions.sequenceId !== token) return;
          emotions.setState('executing_action', 'Downloading resume PDF...', { token });
          try {
            const a = document.createElement('a');
            a.href = perm.url;
            a.download = perm.filename || 'resume.pdf';
            document.body.appendChild(a);
            a.click();
            a.remove();
            card.innerHTML = `<span class="cak-perm-done">✓ Resume download started (${escapeHtml(perm.filename)}).</span>`;
            emotions.setState('success', 'Resume downloaded!', { token, returnToIdleAfterMs: 2600, startSleepWatch: true });
          } catch {
            card.innerHTML = `<span class="cak-perm-fail">Could not auto-start download. Use the link in Hero instead.</span>`;
            emotions.setState('failed', 'Download failed', { token, returnToIdleAfterMs: 2800, startSleepWatch: true });
          }
        }, 320);
      });

      denyBtn?.addEventListener('click', () => {
        const token = emotions.nextToken();
        allowBtn.disabled = true;
        denyBtn.disabled = true;
        card.innerHTML = `<span class="cak-perm-denied">Download cancelled. You can download it anytime from the top Hero button.</span>`;
        emotions.setState('permission_denied', 'Cancelled — let me know what else to check', {
          token,
          returnToIdleAfterMs: 2600,
          startSleepWatch: true
        });
      });

      return card;
    };

    const handleUserMessage = (rawText) => {
      const text = String(rawText || '').trim();
      if (!text) {
        emotions.setState('unclear', 'Type a question to get started', { returnToIdleAfterMs: 2200, startSleepWatch: true });
        return;
      }

      appendMessage('user', escapeHtml(text));
      if (input) input.value = '';
      renderSuggestions([]);

      const token = emotions.nextToken();
      emotions.setState('thinking', 'Understanding your question...', { token });

      const typingEl = document.createElement('div');
      typingEl.className = 'cak-msg cak-msg--bot cak-typing';
      typingEl.innerHTML = '<div class="cak-msg-body"><i></i><i></i><i></i></div>';
      messagesEl.appendChild(typingEl);
      messagesEl.scrollTop = messagesEl.scrollHeight;

      // Stage 1 -> Searching portfolio knowledge
      setTimeout(() => {
        if (emotions.sequenceId !== token) {
          typingEl.remove();
          return;
        }
        emotions.setState('searching', 'Searching portfolio knowledge...', { token });
      }, 240);

      // Stage 2 -> Processing & executing response/navigation
      setTimeout(() => {
        if (emotions.sequenceId !== token) {
          typingEl.remove();
          return;
        }
        emotions.setState('processing', 'Preparing response...', { token });
        const result = engine.processQuery(text);

        setTimeout(() => {
          typingEl.remove();
          if (emotions.sequenceId !== token) return;

          const extra = document.createElement('div');
          extra.className = 'cak-msg-extras';

          if (result.permissionRequest) {
            extra.appendChild(buildPermissionCard(result.permissionRequest));
          }

          let navSucceeded = true;
          if (Array.isArray(result.actions) && result.actions.length) {
            const firstNav = result.actions.find((a) => a.type === 'navigate');
            if (firstNav) {
              navSucceeded = executeAction(firstNav);
            }
            const btnRow = document.createElement('div');
            btnRow.className = 'cak-action-row';
            result.actions.forEach((act) => {
              const b = document.createElement('button');
              b.type = 'button';
              b.className = 'cak-action-btn';
              b.textContent = act.label;
              b.addEventListener('click', () => {
                const actToken = emotions.nextToken();
                emotions.setState('executing_action', `Opening ${act.label}...`, { token: actToken });
                const ok = executeAction(act);
                emotions.setState(ok ? 'success' : 'failed', ok ? 'Opened!' : 'Target unavailable', {
                  token: actToken,
                  returnToIdleAfterMs: 2200,
                  startSleepWatch: true
                });
              });
              btnRow.appendChild(b);
            });
            extra.appendChild(btnRow);
          }

          appendMessage('bot', formatMessageText(result.text), extra.childNodes.length ? extra : null);
          renderSuggestions(result.suggestions);

          if (!navSucceeded) {
            emotions.setState('failed', 'Navigation target not found', {
              token,
              returnToIdleAfterMs: 2600,
              startSleepWatch: true
            });
            return;
          }

          if (result.outcomeState === 'waiting_permission') {
            emotions.setState('waiting_permission', 'Waiting for your confirmation', { token });
            return;
          }

          const isFinalTerminal = ['unclear', 'unexpected', 'apologizing', 'failed'].includes(result.outcomeState);
          emotions.setState(result.outcomeState || 'success', null, {
            token,
            returnToIdleAfterMs: isFinalTerminal ? 3200 : 2400,
            startSleepWatch: true
          });
        }, 260);
      }, 520);
    };

    const seedGreeting = () => {
      if (messagesEl.children.length > 0) return;
      appendMessage(
        'bot',
        formatMessageText(
          "Hi! I’m **CAK**, Anil’s deterministic portfolio guide. Ask me about his projects, tech stack, engineering contributions, or tell me where you’d like to navigate."
        )
      );
      renderSuggestions([
        { label: 'Tell me about Anil', prompt: 'Tell me about Anil' },
        { label: 'Strongest Projects', prompt: 'Show me his strongest projects' },
        { label: 'Open Recruiter View', prompt: 'Open Recruiter View' }
      ]);
    };

    const setPanelOpen = (open) => {
      panel.hidden = !open;
      launcher.setAttribute('aria-expanded', String(open));
      if (open) {
        seedGreeting();
        emotions.setState('happy', 'Ready to help', { startSleepWatch: true });
        setTimeout(() => input?.focus(), 60);
      } else {
        emotions.setState('idle', 'Ready to help');
      }
    };

    launcher.addEventListener('click', () => setPanelOpen(panel.hidden));
    minBtn.addEventListener('click', () => setPanelOpen(false));

    modeBtn.addEventListener('click', () => {
      const next = engine.getMode() === 'general' ? 'recruiter' : 'general';
      engine.setMode(next);
      modeBtn.textContent = next === 'recruiter' ? 'Recruiter' : 'Visitor';
      modeBtn.classList.toggle('is-recruiter', next === 'recruiter');
      const token = emotions.nextToken();
      emotions.setState('found', next === 'recruiter' ? 'Recruiter mode active' : 'Visitor mode active', {
        token,
        returnToIdleAfterMs: 2200,
        startSleepWatch: true
      });
      appendMessage(
        'bot',
        next === 'recruiter'
          ? 'Switched to **Recruiter Mode**. Ask about role fit, Python/React evidence, limitations, or download Anil’s resume.'
          : 'Switched to **Visitor Mode**. Ask about any project, architecture, or section!'
      );
    });

    input.addEventListener('focus', () => emotions.wakeIfSleeping());
    input.addEventListener('input', () => emotions.wakeIfSleeping());

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleUserMessage(input.value);
    });

    // Expose safe programmatic triggers for Recruiter View / tests
    window.CAKAgentUI = {
      open(mode) {
        if (mode && engine.getMode() !== mode) {
          engine.setMode(mode);
          modeBtn.textContent = mode === 'recruiter' ? 'Recruiter' : 'Visitor';
          modeBtn.classList.toggle('is-recruiter', mode === 'recruiter');
        }
        setPanelOpen(true);
      },
      ask(prompt) {
        setPanelOpen(true);
        handleUserMessage(prompt);
      }
    };
  };

  document.addEventListener('DOMContentLoaded', mountAgentWidget);
})();

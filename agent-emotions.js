/* Centralized CAK AI Mascot Emotion Controller
 * Maps real agent execution states to verified mascot expressions with preloading,
 * fallback safety, and monotonic sequence guards against overlapping async transitions.
 */
(() => {
  const EMOTION_ASSETS = {
    happy: 'assets/agent-emotions/happy.png',
    searching: 'assets/agent-emotions/searching.png',
    thinking: 'assets/agent-emotions/thinking.png',
    processing: 'assets/agent-emotions/processing.png',
    excited: 'assets/agent-emotions/excited.png',
    confused: 'assets/agent-emotions/confused.png',
    crying: 'assets/agent-emotions/crying.png',
    angry: 'assets/agent-emotions/angry.png',
    surprised: 'assets/agent-emotions/surprised.png',
    apologetic: 'assets/agent-emotions/apologetic.png',
    sleeping: 'assets/agent-emotions/sleeping.png',
    success: 'assets/agent-emotions/success.png'
  };

  const STATE_TO_EMOTION = {
    idle: { emotion: 'happy', status: 'Ready to help' },
    inactive: { emotion: 'happy', status: 'Ready to help' },
    searching: { emotion: 'searching', status: 'Searching portfolio evidence...' },
    thinking: { emotion: 'thinking', status: 'Understanding your question...' },
    processing: { emotion: 'processing', status: 'Preparing response...' },
    navigating: { emotion: 'excited', status: 'Navigating portfolio...' },
    executing_action: { emotion: 'processing', status: 'Running action...' },
    waiting_permission: { emotion: 'thinking', status: 'Waiting for your confirmation' },
    permission_granted: { emotion: 'happy', status: 'Confirmed! Executing...' },
    permission_denied: { emotion: 'confused', status: 'Action cancelled by user' },
    found: { emotion: 'excited', status: 'Found matching evidence!' },
    success: { emotion: 'success', status: 'Done!' },
    unclear: { emotion: 'confused', status: 'Need a quick clarification' },
    unexpected: { emotion: 'surprised', status: 'Unexpected input noticed' },
    failed: { emotion: 'crying', status: 'Action could not complete' },
    apologizing: { emotion: 'apologetic', status: 'Not verified in portfolio' },
    waiting_input: { emotion: 'sleeping', status: 'Waiting for your input...' }
  };

  class AgentEmotionController {
    constructor() {
      this.state = {
        stateKey: 'idle',
        emotion: 'happy',
        status: STATE_TO_EMOTION.idle.status
      };
      this.listeners = new Set();
      this.sequenceId = 0;
      this.returnTimer = null;
      this.sleepTimer = null;
      this.preloaded = false;
    }

    preload() {
      if (this.preloaded || typeof Image === 'undefined') return;
      this.preloaded = true;
      Object.values(EMOTION_ASSETS).forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }

    getAssetPath(emotion) {
      return EMOTION_ASSETS[emotion] || EMOTION_ASSETS.happy;
    }

    getState() {
      return { ...this.state };
    }

    subscribe(listener) {
      this.listeners.add(listener);
      listener(this.getState(), this.getAssetPath(this.state.emotion));
      return () => this.listeners.delete(listener);
    }

    notify() {
      const snapshot = this.getState();
      const src = this.getAssetPath(snapshot.emotion);
      this.listeners.forEach((fn) => {
        try {
          fn(snapshot, src);
        } catch {
          // Keep other subscribers healthy
        }
      });
    }

    clearTimers() {
      if (this.returnTimer) {
        clearTimeout(this.returnTimer);
        this.returnTimer = null;
      }
      if (this.sleepTimer) {
        clearTimeout(this.sleepTimer);
        this.sleepTimer = null;
      }
    }

    nextToken() {
      this.sequenceId += 1;
      return this.sequenceId;
    }

    setState(stateKey, customStatus, options = {}) {
      const mapped = STATE_TO_EMOTION[stateKey] || STATE_TO_EMOTION.idle;
      const token = options.token ?? this.nextToken();
      if (token < this.sequenceId) return token;

      this.clearTimers();
      this.state = {
        stateKey,
        emotion: options.emotionOverride && EMOTION_ASSETS[options.emotionOverride] ? options.emotionOverride : mapped.emotion,
        status: customStatus || mapped.status
      };
      this.notify();

      if (options.returnToIdleAfterMs && options.returnToIdleAfterMs > 0) {
        this.returnTimer = setTimeout(() => {
          if (this.sequenceId !== token) return;
          this.setState('idle', null, { token, startSleepWatch: options.startSleepWatch });
        }, options.returnToIdleAfterMs);
      } else if (options.startSleepWatch) {
        this.scheduleSleep(token);
      }

      return token;
    }

    scheduleSleep(token) {
      if (this.sleepTimer) clearTimeout(this.sleepTimer);
      this.sleepTimer = setTimeout(() => {
        if (this.sequenceId !== token) return;
        this.setState('waiting_input', 'Waiting for your question...', { token });
      }, 22000);
    }

    wakeIfSleeping() {
      if (this.state.stateKey === 'waiting_input') {
        this.setState('idle', 'Ready to help', { startSleepWatch: true });
      } else if (this.state.stateKey === 'idle') {
        this.scheduleSleep(this.sequenceId);
      }
    }
  }

  window.CAKEmotionController = new AgentEmotionController();
  window.CAKEmotionAssets = EMOTION_ASSETS;
  window.CAKStateToEmotion = STATE_TO_EMOTION;
})();

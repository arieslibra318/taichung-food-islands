export function createAudioController() {
  const BGM_NORMAL_VOL = 0.28;
  const BGM_DUCKED_VOL = 0.06;

  let bgmAudio = null;
  let bgmUrl = null;
  let bgmEnabled = false;
  let voiceEnabled = true;
  let ttsReady = true;

  const speechAudio = new Audio();
  speechAudio.preload = 'auto';
  const ttsBlobCache = new Map();
  let activeAbort = null;
  let activeStateCb = null;
  let currentSpeechState = 'idle';

  function emitState(state) {
    currentSpeechState = state;
    if (activeStateCb) activeStateCb(state);
    updateBgmVolume();
  }

  function updateBgmVolume() {
    if (!bgmAudio) return;
    bgmAudio.volume = currentSpeechState === 'playing' ? BGM_DUCKED_VOL : BGM_NORMAL_VOL;
  }

  async function initStatus() {
    try {
      const res = await fetch('./api/audio-status');
      if (!res.ok) {
        // 靜態託管（沒有 server.py）時沒有 TTS 服務，直接關閉語音導覽
        voiceEnabled = false;
        ttsReady = false;
        return;
      }
      const status = await res.json();
      if (status.ttsReady === false) {
        // 沒有 OPENROUTER_API_KEY 時不要一直打 /api/tts
        voiceEnabled = false;
        ttsReady = false;
      }
      if (status.hasBgm && status.bgmUrl) {
        bgmUrl = status.bgmUrl;
        bgmAudio = new Audio(bgmUrl);
        bgmAudio.loop = true;
        bgmAudio.volume = BGM_NORMAL_VOL;
      }
    } catch {
      // 取不到音訊狀態就當作沒有語音服務，不再打 /api/tts
      voiceEnabled = false;
      ttsReady = false;
    }
  }
  const statusPromise = initStatus();

  async function toggleBgm() {
    await statusPromise;
    if (!bgmAudio) return false;
    if (bgmEnabled) {
      bgmAudio.pause();
      bgmEnabled = false;
    } else {
      updateBgmVolume();
      try {
        await bgmAudio.play();
        bgmEnabled = true;
      } catch {
        bgmEnabled = false;
      }
    }
    return bgmEnabled;
  }

  function stopSpeech() {
    if (activeAbort) {
      activeAbort.abort();
      activeAbort = null;
    }
    speechAudio.pause();
    speechAudio.currentTime = 0;
    emitState('idle');
  }

  function setVoiceEnabled(on) {
    voiceEnabled = Boolean(on);
    if (!voiceEnabled) {
      stopSpeech();
    }
  }

  speechAudio.addEventListener('ended', () => emitState('idle'));
  speechAudio.addEventListener('error', () => emitState('error'));

  async function speak(id, text, onStateChange) {
    if (onStateChange) activeStateCb = onStateChange;

    if (activeAbort) {
      activeAbort.abort();
      activeAbort = null;
    }
    speechAudio.pause();
    speechAudio.currentTime = 0;

    if (!text) {
      emitState('idle');
      return;
    }

    // Instant replay from client blob cache
    if (ttsBlobCache.has(id)) {
      speechAudio.src = ttsBlobCache.get(id);
      try {
        emitState('playing');
        await speechAudio.play();
      } catch {
        emitState('idle');
      }
      return;
    }

    const controller = new AbortController();
    activeAbort = controller;
    emitState('loading');

    try {
      const res = await fetch('./api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, text }),
        signal: controller.signal
      });
      if (!res.ok) {
        throw new Error(`TTS HTTP ${res.status}`);
      }
      const blob = await res.blob();
      if (controller.signal.aborted) return;

      const blobUrl = URL.createObjectURL(blob);
      ttsBlobCache.set(id, blobUrl);
      speechAudio.src = blobUrl;
      emitState('playing');
      await speechAudio.play();
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      console.warn('TTS playback error:', err);
      emitState('error');
    } finally {
      if (activeAbort === controller) {
        activeAbort = null;
      }
    }
  }

  return {
    toggleBgm,
    isBgmEnabled: () => bgmEnabled,
    setVoiceEnabled,
    isVoiceEnabled: () => voiceEnabled,
    isTtsReady: () => ttsReady,
    getSpeechState: () => currentSpeechState,
    speak,
    stopSpeech
  };
}

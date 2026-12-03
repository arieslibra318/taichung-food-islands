// 背景音樂控制（可選）。
// 需要先用 scripts/generate_bgm.py 產生 assets/audio/bgm_taichung_food.*，
// 並透過 server.py 的 /api/audio-status 取得。沒有配樂檔時，app.js 會自動隱藏配樂按鈕。
export function createAudioController() {
  const BGM_VOLUME = 0.28;

  let bgmAudio = null;
  let bgmUrl = null;
  let bgmEnabled = false;

  // server.py 只綁 127.0.0.1，所以只有本機執行時才有 /api/audio-status。
  // 靜態託管（GitHub Pages）直接跳過，避免在 console 留下 404。
  function hasLocalServer() {
    const h = location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1';
  }

  async function initStatus() {
    if (!hasLocalServer()) return;
    try {
      const res = await fetch('./api/audio-status');
      if (!res.ok) return;
      const status = await res.json();
      if (status.hasBgm && status.bgmUrl) {
        bgmUrl = status.bgmUrl;
        bgmAudio = new Audio(bgmUrl);
        bgmAudio.loop = true;
        bgmAudio.volume = BGM_VOLUME;
      }
    } catch {
      // 靜態託管（沒有 server.py）時沒有 /api/audio-status，維持無配樂狀態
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
      bgmAudio.volume = BGM_VOLUME;
      try {
        await bgmAudio.play();
        bgmEnabled = true;
      } catch {
        bgmEnabled = false;
      }
    }
    return bgmEnabled;
  }

  return {
    ready: statusPromise,
    toggleBgm,
    isBgmEnabled: () => bgmEnabled,
    hasBgm: () => Boolean(bgmAudio),
    bgmSource: () => bgmUrl
  };
}

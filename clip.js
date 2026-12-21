/* ======================================================================
   «С Новым Годом КОНСИСТ!» — клип в карточке и «дыхание» надписи в такт ритму.

   Клип: video/deepvocals-moonlit-reggae.mp4.

   Список низкочастотных ударов и доборных онсетов из средних частот
   посчитан заранее по самому треку. В рантайме не используется
   Web Audio Analyser: при открытии страницы через file:// браузер
   не отдаёт медиа-данные в AnalyserNode. Пульс считается по
   video.currentTime, поэтому остаётся синхронным с клипом независимо
   от частоты кадров 3D-сцены.

   Клип стартует по кнопке «НАЧИНАЕМ» (SnowClip.start()) — после вылета
   карточек модулей и перед проявлением видеокарточек. Кнопка даёт браузеру
   пользовательский жест, поэтому звук включается сразу; громкость плавно
   растёт с 0 до обычной за 1,5 секунды.
   ====================================================================== */

(function () {
  'use strict';

  if (window.SnowClip) return;

  const CLIP_SRC = 'video/deepvocals-moonlit-reggae.mp4';
  const CLIP_DATA_SRC = 'video/clip-data.js';
  const TARGET_VOLUME = 0.4;
  const INITIAL_START_SECONDS = 0;
  const INITIAL_FADE_IN_MS = 1500;
  const FADE_IN_MS = 700;
  const FADE_OUT_MS = 260;
  const BEAT_ATTACK = 0.055;
  const BEAT_DECAY = 0.28;
  const BEAT_TAIL = 2.0;
  const PULSE_NORMALIZER = 0.73;
  const PULSE_SMOOTH_TAU = 0.02;

  // Пары [время, сила] для онсетов, секунды.
  const BEAT_DATA = [
    0.460,0.31, 0.941,0.39, 1.432,0.36, 1.924,0.41, 2.407,0.38, 2.890,0.37, 3.618,0.42, 4.110,0.30,
    4.581,0.41, 5.301,0.38, 5.782,0.40, 6.270,0.41, 6.745,0.53, 7.229,0.47, 7.710,0.50, 8.199,0.33,
    8.688,0.35, 9.173,0.37, 9.645,0.34, 10.136,0.36, 10.611,0.52, 11.104,0.32, 11.823,0.34, 12.299,0.36,
    13.005,0.35, 13.509,0.32, 13.978,0.62, 14.463,0.62, 14.949,0.31, 15.673,1.00, 16.151,0.88, 16.532,0.35,
    17.109,0.79, 17.588,0.98, 18.067,0.92, 18.449,0.35, 19.026,0.82, 19.504,1.00, 19.983,0.84, 20.463,0.94,
    20.941,0.79, 21.418,1.00, 21.897,0.85, 22.379,0.99, 22.856,0.84, 23.334,0.92, 23.813,0.79, 24.292,0.96,
    24.771,0.84, 25.251,1.00, 25.729,0.92, 26.210,1.00, 26.688,0.84, 27.166,1.00, 27.646,0.91, 28.126,1.00,
    28.605,0.80, 29.083,1.00, 29.562,0.88, 30.042,1.00, 30.522,0.92, 31.000,1.00, 31.479,0.88, 31.960,0.88,
    32.438,0.83, 32.917,0.93, 33.397,0.84, 33.876,1.00, 34.356,0.87, 34.834,1.00, 35.313,0.96, 35.793,1.00,
    36.271,0.94, 36.750,1.00, 37.229,1.00, 37.598,0.35, 38.189,0.95, 38.668,1.00, 39.147,1.00, 39.626,1.00,
    40.106,1.00, 40.583,1.00, 41.064,1.00, 41.542,1.00, 42.021,1.00, 42.500,1.00, 42.979,1.00, 43.458,1.00,
    43.936,1.00, 44.416,1.00, 44.895,1.00, 45.373,1.00, 45.851,0.91, 46.331,1.00, 46.809,0.99, 47.288,1.00,
    47.767,1.00, 48.246,1.00, 48.724,0.97, 49.090,0.35, 49.682,0.88, 50.161,1.00, 50.639,0.94, 51.014,0.35,
    51.597,0.99, 52.076,1.00, 52.555,0.98, 52.925,0.42, 53.514,0.98, 53.993,1.00, 54.471,1.00, 54.950,1.00,
    55.429,0.92, 55.908,1.00, 56.388,1.00, 56.867,1.00, 57.344,1.00, 57.820,0.40, 58.301,0.36, 58.779,0.45,
    59.257,0.41, 59.734,0.38, 60.224,0.35, 60.805,0.52, 61.655,1.00, 62.128,0.91, 62.503,0.41, 63.083,1.00,
    63.560,1.00, 64.041,0.86, 64.417,0.42, 64.996,0.90, 65.475,1.00, 65.953,0.90, 66.433,1.00, 66.909,0.97,
    67.387,1.00, 67.866,0.86, 68.344,1.00, 68.823,0.88, 69.301,1.00, 69.779,0.90, 70.259,1.00, 70.736,0.88,
    71.215,1.00, 71.692,0.96, 72.171,0.95, 72.650,0.86, 73.127,1.00, 73.608,0.90, 73.991,0.44, 74.565,0.93,
    75.042,1.00, 75.520,0.91, 75.909,0.35, 76.476,0.92, 76.954,1.00, 77.433,0.95, 77.808,0.37, 78.388,0.87,
    78.866,1.00, 79.344,0.87, 79.721,0.37, 80.300,0.93, 80.778,1.00, 81.257,0.92, 81.637,0.35, 82.213,0.86,
    82.691,1.00, 83.170,0.88, 83.547,0.35, 84.127,0.84, 84.602,1.00, 85.081,0.86, 85.560,0.99, 86.037,0.91,
    86.514,0.99, 86.993,0.90, 87.471,1.00, 87.948,0.86, 88.426,1.00, 88.904,0.90, 89.289,0.36, 89.860,1.00,
    90.339,1.00, 90.815,1.00, 91.197,0.35, 91.771,0.85, 92.248,1.00, 92.726,0.87, 93.109,0.35, 93.683,0.98,
    94.160,1.00, 94.638,0.97, 95.116,1.00, 95.593,0.93, 96.072,1.00, 96.549,1.00, 97.027,1.00, 97.505,0.96,
    97.983,1.00, 98.460,0.98, 98.939,1.00, 99.419,0.81, 99.792,0.36, 100.369,0.96, 100.847,1.00, 101.325,0.92,
    101.803,1.00, 102.282,0.95, 102.759,1.00, 103.148,0.35, 103.539,0.38, 104.190,0.52, 104.665,0.60, 105.144,0.55,
    105.620,0.67, 106.099,0.58, 106.579,0.55, 107.054,0.42, 107.531,1.00, 108.009,1.00, 108.488,1.00, 108.868,0.43,
    109.443,1.00, 109.925,0.73, 110.399,1.00, 110.877,0.94, 111.352,1.00, 111.830,0.94, 112.204,0.38, 112.786,0.94,
    113.153,0.35, 113.741,0.84, 114.149,0.38, 114.694,0.87, 115.170,1.00, 115.649,0.93, 116.036,0.40, 116.602,1.00,
    117.080,1.00, 117.557,1.00, 117.937,0.41, 118.512,1.00, 118.988,1.00, 119.465,1.00, 119.851,0.49, 120.421,1.00,
    120.897,1.00, 121.374,1.00, 121.751,0.41, 122.330,1.00, 122.802,0.45, 123.280,0.61, 123.759,0.65, 124.236,0.58,
    124.710,0.74, 125.189,0.58, 125.664,0.58, 126.142,0.59, 126.617,0.60, 127.095,0.58, 127.572,0.65, 128.050,0.69,
    128.525,0.65, 129.003,0.61, 129.479,0.67, 129.955,0.64, 130.432,0.72, 130.909,0.62, 131.384,0.62, 131.862,0.55,
    132.337,0.61, 132.815,0.57, 133.290,0.77, 133.768,0.53, 134.244,0.66, 134.943,0.31, 135.429,0.30, 135.935,0.30,
    136.372,0.55, 136.848,0.61, 137.564,0.57, 138.048,1.00, 138.524,1.00, 138.909,0.47, 139.259,0.41, 139.731,0.39,
    140.427,1.00, 140.808,0.62, 141.167,0.45, 141.857,1.00, 142.333,1.00, 142.710,0.43, 143.285,1.00, 143.762,1.00,
    144.238,1.00, 144.615,0.48, 144.971,0.35, 145.666,1.00, 146.142,1.00, 146.517,0.40, 147.094,1.00, 147.571,1.00,
    148.047,1.00, 148.418,0.35, 148.998,1.00, 149.475,1.00, 149.950,1.00, 150.327,0.56, 150.684,0.43, 151.160,0.40,
    151.854,1.00, 152.234,0.54, 152.806,1.00, 153.282,1.00, 153.758,1.00, 154.133,0.42, 154.492,0.40, 154.971,0.45,
    155.663,1.00, 156.042,0.62, 156.614,1.00, 157.091,1.00, 157.565,1.00, 157.941,0.45, 158.517,1.00, 158.993,1.00,
    159.469,1.00, 159.846,0.46, 160.421,1.00, 160.897,1.00, 161.373,1.00, 161.747,0.35, 162.325,1.00, 162.801,1.00,
    163.277,1.00, 163.649,0.40, 164.227,1.00, 164.702,0.57, 165.178,0.50, 165.653,0.67, 166.129,0.56, 166.606,0.65,
    167.082,0.56, 167.557,0.67, 168.040,0.41, 168.510,1.00, 169.225,1.00, 169.692,0.34, 170.418,1.00, 171.132,1.00,
    171.592,0.36, 172.321,1.00, 173.025,0.39, 173.493,0.34, 174.220,1.00, 174.934,1.00, 175.396,0.33, 176.124,1.00,
    176.836,1.00, 177.294,0.34, 178.024,1.00, 178.739,0.86, 179.205,0.32, 179.926,1.00, 180.603,0.34, 181.567,0.30,
    182.531,0.46, 182.992,0.62, 183.721,1.00, 184.196,1.00, 184.582,0.43, 184.950,0.35, 185.410,0.45, 185.897,0.35,
    186.358,0.37, 186.711,0.35, 187.524,1.00, 188.000,1.00, 188.372,0.46, 188.951,1.00, 189.425,1.00, 189.900,1.00,
    190.279,0.38, 190.852,1.00, 191.328,1.00, 191.803,1.00, 192.180,0.45, 192.753,1.00, 193.228,1.00, 193.705,1.00,
    194.079,0.44, 194.656,1.00, 195.132,1.00, 195.552,0.39, 195.979,0.57, 196.343,0.37, 196.817,0.38
  ];

  const beatCount = BEAT_DATA.length / 2;
  const beatTime = new Float32Array(beatCount);
  const beatStrength = new Float32Array(beatCount);
  for (let i = 0; i < beatCount; i++) {
    beatTime[i] = BEAT_DATA[i * 2];
    beatStrength[i] = BEAT_DATA[i * 2 + 1];
  }

  const video = document.createElement('video');
  video.id = 'clipVideo';
  video.preload = 'auto';
  video.loop = true;
  video.volume = TARGET_VOLUME;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  // Видео не показываем на странице: его кадры используются как текстура
  // карточки. Держим элемент за пределами кадра, но не display:none,
  // чтобы браузер продолжал декодировать поток.
  video.style.cssText =
    'position:fixed;left:-10000px;top:0;width:2px;height:2px;opacity:0;pointer-events:none;';
  document.body.appendChild(video);

  let sourceReady = false;
  let pendingPlay = false;
  // Клип ждёт нажатия кнопки «НАЧИНАЕМ»: она даёт браузеру пользовательский
  // жест, без которого звук может быть заблокирован.
  let autoplayHeld = true;
  let sceneStarted = false;
  // Пока поверх сцены открыта пасхалка с видео, клип не должен
  // подниматься из паузы от случайных жестов.
  let overlayHold = false;
  let overlayWasPlaying = false;

  function useClipSource(url) {
    video.src = url;
    video.load();
    sourceReady = true;
    if (pendingPlay) {
      pendingPlay = false;
      startPlayback(false);
    }
  }

  // При открытии через file:// WebGL не принимает видео напрямую с file-URL:
  // браузер считает его кросс-доменным. Поэтому для file:// клип подгружается
  // из base64-файла и открывается как blob-URL. По HTTP используется сам mp4.
  function loadClipSource() {
    if (window.location.protocol !== 'file:') {
      useClipSource(CLIP_SRC);
      return;
    }

    const dataScript = document.createElement('script');
    dataScript.src = CLIP_DATA_SRC;
    dataScript.async = true;
    dataScript.onload = function () {
      if (!window.CLIP_DATA_BASE64) {
        useClipSource(CLIP_SRC);
        return;
      }
      try {
        const base64 = window.CLIP_DATA_BASE64;
        window.CLIP_DATA_BASE64 = null;
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        useClipSource(URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' })));
      } catch (error) {
        useClipSource(CLIP_SRC);
      }
    };
    dataScript.onerror = function () {
      useClipSource(CLIP_SRC);
    };
    document.head.appendChild(dataScript);
  }

  // Первый запуск — с начала клипа. currentTime можно выставить до загрузки
  // метаданных: браузер запомнит стартовую позицию, а после loadedmetadata
  // мы дополнительно проверим её на случай нестандартного поведения.
  let initialSeekDone = false;

  function positionInitialTrack() {
    if (initialSeekDone || video.readyState < 1) return;
    try {
      video.currentTime = INITIAL_START_SECONDS;
      initialSeekDone = true;
    } catch (error) {
      // Если перемотка пока недоступна, повторим после loadedmetadata.
    }
  }

  try {
    video.currentTime = INITIAL_START_SECONDS;
  } catch (error) {
    // Позиция применится событием loadedmetadata.
  }
  video.addEventListener('loadedmetadata', positionInitialTrack, { once: true });
  if (video.readyState >= 1) positionInitialTrack();

  // Если автозапуск запрошен до загрузки метаданных, дождёмся их:
  // иначе браузер может на мгновение запустить видео и сразу поставить на паузу.
  video.addEventListener('loadedmetadata', function () {
    if (sourceReady && pendingPlay) {
      pendingPlay = false;
      startPlayback(false);
    }
  });

  const button = document.getElementById('clipToggle');
  const seekInput = document.getElementById('clipSeek');
  const currentTimeLabel = document.getElementById('clipCurrentTime');
  const durationLabel = document.getElementById('clipDuration');
  const stageHint = document.getElementById('stageHint');
  const stageHintText = document.getElementById('stageHintText');
  const DEFAULT_STAGE_HINT = stageHintText ? stageHintText.textContent : '';
  let fadeTimer = null;
  let fadeFrom = TARGET_VOLUME;
  let fadeTarget = TARGET_VOLUME;
  let fadeStartedAt = 0;
  let fadeDuration = 1;
  let fadeDone = null;
  let smoothedPulse = 0;
  let failed = false;
  let gestureListenersActive = true;
  let userInteracted = false;
  let initialPlaybackPending = true;
  let pointerScrubbing = false;
  let unmutePending = false;

  // --- Плавная громкость ----------------------------------------------
  function clearFade() {
    if (fadeTimer !== null) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
    fadeDone = null;
  }

  function stepFade() {
    let progress = (performance.now() - fadeStartedAt) / fadeDuration;
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;
    video.volume = Math.max(0, Math.min(1, fadeFrom + (fadeTarget - fadeFrom) * progress));
    if (progress >= 1) {
      const done = fadeDone;
      clearFade();
      if (done) done();
    }
  }

  function fadeTo(target, duration, done) {
    clearFade();
    fadeFrom = video.volume;
    fadeTarget = target;
    fadeStartedAt = performance.now();
    fadeDuration = Math.max(1, duration);
    fadeDone = done || null;
    fadeTimer = setInterval(stepFade, 40);
    stepFade();
  }

  // --- Шкала воспроизведения ------------------------------------------
  function formatTime(seconds, roundUp) {
    if (!Number.isFinite(seconds)) return '0:00';
    const total = Math.max(0, roundUp ? Math.ceil(seconds) : Math.floor(seconds));
    const minutes = Math.floor(total / 60);
    const rest = total % 60;
    return minutes + ':' + (rest < 10 ? '0' : '') + rest;
  }

  function updateSeekText(current, duration) {
    if (currentTimeLabel) currentTimeLabel.textContent = formatTime(current);

    if (Number.isFinite(duration) && duration > 0) {
      if (durationLabel) durationLabel.textContent = formatTime(duration);
    }

    if (seekInput) {
      const total = Number.isFinite(duration) && duration > 0
        ? ' из ' + formatTime(duration)
        : '';
      seekInput.setAttribute('aria-valuetext', formatTime(current) + total);
    }
  }

  function syncSeekUi() {
    if (!seekInput) return;

    const duration = video.duration;
    if (Number.isFinite(duration) && duration > 0) {
      const max = String(duration);
      if (seekInput.max !== max) seekInput.max = max;
    }

    if (pointerScrubbing) return;

    const max = Number(seekInput.max) || 1;
    const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
    const value = Math.min(Math.max(current, 0), max);
    seekInput.value = String(value);
    seekInput.style.setProperty('--fill', ((value / max) * 100).toFixed(2) + '%');
    updateSeekText(value, duration);
  }

  function handleSeekInput() {
    if (!seekInput) return;

    const max = Number(seekInput.max) || 1;
    const raw = Number(seekInput.value);
    const target = Math.min(Math.max(Number.isFinite(raw) ? raw : 0, 0), max);

    try {
      video.currentTime = target;
      // Пользователь сам выбрал позицию: не возвращаем его на стартовые 15 с
      // после загрузки метаданных.
      initialSeekDone = true;
    } catch (error) {
      // До загрузки метаданных браузер может отложить перемотку.
    }

    seekInput.style.setProperty('--fill', ((target / max) * 100).toFixed(2) + '%');
    updateSeekText(target, video.duration);
  }

  function stopPointerScrub() {
    if (!pointerScrubbing) return;
    pointerScrubbing = false;
    syncSeekUi();
  }

  // --- Кнопка и состояние ---------------------------------------------
  function isPlaying() {
    return Boolean(video) && !video.paused && !video.ended;
  }

  function setSoundHint(visible) {
    if (!stageHintText) return;
    const text = visible
      ? 'Нажмите, чтобы включить звук'
      : DEFAULT_STAGE_HINT;
    if (stageHintText.textContent !== text) {
      stageHintText.textContent = text;
    }
    if (stageHint) {
      stageHint.classList.toggle('is-sound', visible);
    }
  }

  function syncButton() {
    if (!button) return;
    const playing = !failed && isPlaying();
    const audible = playing && !video.muted;
    button.classList.toggle('is-playing', playing);
    button.classList.toggle('is-muted', playing && !audible);
    button.setAttribute('aria-pressed', playing ? 'true' : 'false');
    const title = failed
      ? 'Клип недоступен'
      : (playing && video.muted
        ? 'Включить звук'
        : (playing ? 'Пауза клипа' : 'Запустить клип'));
    button.title = title;
    button.setAttribute('aria-label', title);
  }

  function handleFatalError(error) {
    failed = true;
    clearFade();
    if (button) {
      button.classList.add('is-error');
      button.disabled = true;
    }
    if (seekInput) {
      seekInput.disabled = true;
    }
    syncButton();
    if (window.console && typeof console.warn === 'function') {
      console.warn('Клип не загрузился:', error || 'неизвестная ошибка');
    }
  }

  // --- Запуск и остановка ---------------------------------------------
  function removeGestureListeners() {
    if (!gestureListenersActive) return;
    gestureListenersActive = false;
    document.removeEventListener('pointerdown', onFirstGesture, true);
    document.removeEventListener('click', onFirstGesture, true);
  }

  function addGestureListeners() {
    if (gestureListenersActive) return;
    gestureListenersActive = true;
    document.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
    document.addEventListener('click', onFirstGesture, { capture: true, passive: true });
  }

  function stopPlayback() {
    if (video.paused) {
      clearFade();
      syncButton();
      return;
    }
    fadeTo(0, FADE_OUT_MS, function () {
      if (!video.paused) video.pause();
    });
    syncButton();
  }

  // Если браузер не разрешает звуковой автозапуск, клип всё равно стартует
  // сразу — без звука. Первое касание включает звук и плавно поднимает громкость.
  function startMutedPlayback() {
    if (failed) return;
    if (overlayHold) return;
    if (!sourceReady) {
      pendingPlay = true;
      return;
    }
    if (!video.paused) {
      video.muted = true;
      setSoundHint(true);
      syncButton();
      return;
    }

    clearFade();
    video.muted = true;
    video.volume = 0;

    let promise;
    try {
      promise = video.play();
    } catch (error) {
      handleFatalError(error);
      return;
    }

    if (!promise || typeof promise.then !== 'function') {
      setSoundHint(true);
      syncButton();
      return;
    }

    promise.then(function () {
      setSoundHint(true);
      syncButton();
    }).catch(function (error) {
      const name = error && error.name;
      if (name !== 'NotAllowedError' && name !== 'AbortError') {
        handleFatalError(error);
      }
      syncButton();
    });
  }

  // Включение звука по жесту: снимаем mute и запускаем/продолжаем клип.
  function enableSoundFromGesture(withFade) {
    if (failed || unmutePending) return;
    if (overlayHold) return;
    if (!sourceReady) {
      pendingPlay = true;
      return;
    }

    unmutePending = true;
    const isInitialStart = initialPlaybackPending;
    const shouldFade = withFade || isInitialStart;
    const fadeInDuration = isInitialStart ? INITIAL_FADE_IN_MS : FADE_IN_MS;

    clearFade();
    video.muted = false;
    video.volume = shouldFade ? 0 : TARGET_VOLUME;

    let promise;
    try {
      promise = video.play();
    } catch (error) {
      unmutePending = false;
      handleFatalError(error);
      return;
    }

    syncButton();

    if (!promise || typeof promise.then !== 'function') {
      unmutePending = false;
      if (isInitialStart) initialPlaybackPending = false;
      if (shouldFade) fadeTo(TARGET_VOLUME, fadeInDuration);
      setSoundHint(false);
      removeGestureListeners();
      syncButton();
      return;
    }

    promise.then(function () {
      unmutePending = false;
      if (isInitialStart) initialPlaybackPending = false;
      if (shouldFade) fadeTo(TARGET_VOLUME, fadeInDuration);
      setSoundHint(false);
      removeGestureListeners();
      syncButton();
    }).catch(function (error) {
      unmutePending = false;
      const name = error && error.name;
      if (name === 'NotAllowedError') {
        startMutedPlayback();
        return;
      }
      if (name !== 'AbortError') {
        handleFatalError(error);
      }
      syncButton();
    });
  }

  function startPlayback(withFade) {
    if (failed) return;
    if (overlayHold) return;
    if (!sourceReady) {
      pendingPlay = true;
      return;
    }
    if (video.readyState < 1) {
      pendingPlay = true;
      return;
    }
    if (!video.paused) {
      if (video.muted) {
        enableSoundFromGesture(withFade);
      } else if (withFade) {
        fadeTo(TARGET_VOLUME, 180);
      }
      return;
    }

    const isInitialStart = initialPlaybackPending;
    const shouldFade = withFade || isInitialStart;
    const fadeInDuration = isInitialStart ? INITIAL_FADE_IN_MS : FADE_IN_MS;

    clearFade();
    video.muted = false;
    video.volume = shouldFade ? 0 : TARGET_VOLUME;

    let promise;
    try {
      promise = video.play();
    } catch (error) {
      handleFatalError(error);
      return;
    }

    if (!promise || typeof promise.then !== 'function') {
      if (isInitialStart) initialPlaybackPending = false;
      if (shouldFade) fadeTo(TARGET_VOLUME, fadeInDuration);
      setSoundHint(false);
      removeGestureListeners();
      syncButton();
      return;
    }

    promise.then(function () {
      if (isInitialStart) initialPlaybackPending = false;
      if (shouldFade) fadeTo(TARGET_VOLUME, fadeInDuration);
      setSoundHint(false);
      removeGestureListeners();
      syncButton();
    }).catch(function (error) {
      const name = error && error.name;
      if (name === 'NotAllowedError') {
        startMutedPlayback();
        return;
      }
      if (name !== 'AbortError') {
        handleFatalError(error);
      }
      syncButton();
    });
  }

  function togglePlayback() {
    if (autoplayHeld) return;
    if (overlayHold) return;
    if (!video.paused && video.muted) {
      enableSoundFromGesture(true);
    } else if (video.paused) {
      startPlayback(true);
    } else if (fadeTimer !== null && fadeTarget === 0) {
      // Пользователь передумал во время короткого затухания.
      fadeTo(TARGET_VOLUME, 180);
      syncButton();
    } else {
      stopPlayback();
    }
  }

  // --- Пульс в такт клипу ---------------------------------------------
  function envelopeAt(seconds) {
    let lo = 0;
    let hi = beatTime.length - 1;
    let last = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (beatTime[mid] <= seconds) {
        last = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    let value = 0;
    for (let i = last; i >= 0; i--) {
      const age = seconds - beatTime[i];
      if (age > BEAT_TAIL) break;
      value += beatStrength[i]
        * (1 - Math.exp(-age / BEAT_ATTACK))
        * Math.exp(-age / BEAT_DECAY);
    }
    return Math.min(1, value / PULSE_NORMALIZER);
  }

  function getPulse(dt) {
    let target = 0;
    if (isPlaying() && Number.isFinite(video.currentTime)) {
      target = envelopeAt(video.currentTime);
    }

    let step = (typeof dt === 'number' && Number.isFinite(dt) && dt > 0) ? dt : 1 / 60;
    if (step > 0.25) step = 0.25;
    const alpha = 1 - Math.exp(-step / PULSE_SMOOTH_TAU);
    smoothedPulse += (target - smoothedPulse) * alpha;
    if (smoothedPulse < 0.0001) smoothedPulse = 0;
    if (smoothedPulse > 1) smoothedPulse = 1;
    return smoothedPulse;
  }

  // --- Первый жест пользователя ---------------------------------------
  function isButtonTarget(event) {
    return Boolean(button && event && event.target && button.contains(event.target));
  }

  function onFirstGesture(event) {
    if (autoplayHeld) return;
    if (overlayHold) return;
    if (isButtonTarget(event)) return;
    userInteracted = true;
    if (video.paused) {
      startPlayback(true);
    } else if (video.muted) {
      enableSoundFromGesture(true);
    }
  }

  document.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
  document.addEventListener('click', onFirstGesture, { capture: true, passive: true });

  if (button) {
    button.addEventListener('click', function () {
      if (autoplayHeld || overlayHold) return;
      userInteracted = true;
      togglePlayback();
    });
    syncButton();
  }

  if (seekInput) {
    seekInput.addEventListener('pointerdown', function () {
      pointerScrubbing = true;
    });
    seekInput.addEventListener('input', handleSeekInput);
    window.addEventListener('pointerup', stopPointerScrub, true);
    window.addEventListener('pointercancel', stopPointerScrub, true);
    window.addEventListener('blur', stopPointerScrub);
    syncSeekUi();

    video.addEventListener('timeupdate', syncSeekUi);
    video.addEventListener('seeked', syncSeekUi);
    video.addEventListener('loadedmetadata', syncSeekUi);
    video.addEventListener('durationchange', syncSeekUi);
  }

  video.addEventListener('play', function () {
    if (!video.muted) removeGestureListeners();
    syncButton();
  });
  video.addEventListener('playing', syncButton);
  video.addEventListener('pause', function () {
    // Браузер может разрешить звуковой старт на мгновение и сразу
    // поставить видео на паузу. Тогда немедленно запускаем его без звука,
    // а первый жест пользователя вернёт звук.
    if (
      !overlayHold &&
      !autoplayHeld &&
      !userInteracted &&
      sourceReady &&
      !failed &&
      !video.muted &&
      !video.ended
    ) {
      initialPlaybackPending = true;
      addGestureListeners();
      startMutedPlayback();
    }
    syncButton();
  });
  video.addEventListener('error', function () {
    handleFatalError(video.error);
  });

  // --- Автозапуск после команды сцены ----------------------------------
  // Если браузер разрешает звук — запускаем со звуком; если нет, клип
  // всё равно стартует сразу, а первый жест включает и плавно поднимает звук.
  function tryAutoplay() {
    if (autoplayHeld) return;
    if (overlayHold) return;
    if (!userInteracted && gestureListenersActive && video.paused && !failed) startPlayback(false);
  }

  if (document.readyState === 'complete') {
    tryAutoplay();
  } else {
    window.addEventListener('load', tryAutoplay, { once: true });
  }

  loadClipSource();

  // Сцену запускает кнопка «НАЧИНАЕМ»; app.js в момент проявления
  // видеокарточек тоже вызывает этот метод, но повторный старт игнорируется.
  function startWithScene() {
    if (failed || sceneStarted) return;
    sceneStarted = true;
    autoplayHeld = false;
    try {
      video.currentTime = INITIAL_START_SECONDS;
    } catch (error) {
      // Если метаданные ещё не готовы, стартовая позиция и так нулевая.
    }
    initialSeekDone = true;
    startPlayback(false);
  }

  // Останавливаем клип на время показа видео-пасхалки. Запоминаем, играл ли
  // он до этого, чтобы не запускать его после окна, если пользователь сам
  // поставил клип на паузу. overlayHold не даёт глобальным жестам внутри
  // модального окна снова запустить клип под ним.
  function pauseForOverlay() {
    if (overlayHold) return;
    overlayHold = true;
    overlayWasPlaying = !video.paused;
    if (!video.paused) {
      clearFade();
      video.pause();
    }
    syncButton();
  }

  function resumeAfterOverlay() {
    if (!overlayHold) return;
    overlayHold = false;
    const shouldResume = overlayWasPlaying;
    overlayWasPlaying = false;
    if (shouldResume && !failed) {
      startPlayback(true);
    }
    syncButton();
  }

  function isReady() {
    // Сцена показывает кнопку запуска только когда клип готов играть без
    // догрузки: readyState 4 — HAVE_ENOUGH_DATA (вместо прежних метаданных).
    return failed || (sourceReady && video.readyState >= 4);
  }

  window.SnowClip = {
    getPulse: getPulse,
    video: video,
    start: startWithScene,
    pauseForOverlay: pauseForOverlay,
    resumeAfterOverlay: resumeAfterOverlay,
    isReady: isReady
  };
})();

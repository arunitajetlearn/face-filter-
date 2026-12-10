(() => {
  'use strict';

  /**
   * Six trendy face filters with matching live CSS preview filters/overlays
   * and HTML Canvas rendering so captured photos match the live preview.
   */
  const FILTERS = [
    {
      id: 'vintage-glow',
      name: 'Vintage Glow',
      tag: 'Warm',
      description: 'Warm vintage colour tones with a soft golden glow.',
      cssFilter: 'sepia(0.38) contrast(1.06) brightness(1.06) saturate(1.18)',
      overlayClass: 'overlay-vintage',
      thumbClass: 'thumb-vintage',
      accentColor: '#d97706',
      drawOverlay(ctx, w, h) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const glow = ctx.createRadialGradient(w * 0.28, h * 0.22, 0, w * 0.28, h * 0.22, Math.max(w, h) * 0.62);
        glow.addColorStop(0, 'rgba(255, 212, 128, 0.30)');
        glow.addColorStop(1, 'rgba(255, 212, 128, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = 'multiply';
        const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
        vignette.addColorStop(0, 'rgba(255, 255, 255, 1)');
        vignette.addColorStop(1, 'rgba(130, 88, 52, 0.72)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      },
    },
    {
      id: 'black-white',
      name: 'Black & White',
      tag: 'Classic',
      description: 'Classic monochrome photography effect.',
      cssFilter: 'grayscale(1) contrast(1.2) brightness(1.03)',
      overlayClass: 'overlay-bw',
      thumbClass: 'thumb-bw',
      accentColor: '#3f3f46',
      drawOverlay(ctx, w, h) {
        ctx.save();
        const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.3, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
        vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vignette.addColorStop(1, 'rgba(0, 0, 0, 0.36)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      },
    },
    {
      id: 'dreamy-blur',
      name: 'Dreamy Blur',
      tag: 'Soft',
      description: 'Soft, dreamy appearance with a subtle glow.',
      cssFilter: 'blur(1.4px) brightness(1.1) contrast(0.94) saturate(1.12)',
      overlayClass: 'overlay-dreamy',
      thumbClass: 'thumb-dreamy',
      accentColor: '#a855f7',
      drawOverlay(ctx, w, h) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const bloom = ctx.createRadialGradient(w * 0.5, h * 0.38, 0, w * 0.5, h * 0.38, Math.max(w, h) * 0.75);
        bloom.addColorStop(0, 'rgba(255, 240, 252, 0.34)');
        bloom.addColorStop(0.55, 'rgba(216, 180, 254, 0.16)');
        bloom.addColorStop(1, 'rgba(216, 180, 254, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      },
    },
    {
      id: 'pink-blush',
      name: 'Pink Blush',
      tag: 'Rosy',
      description: 'Soft pink tones with a gentle blush effect.',
      cssFilter: 'brightness(1.06) contrast(1.02) saturate(1.18) hue-rotate(-8deg)',
      overlayClass: 'overlay-pink-blush',
      thumbClass: 'thumb-pink-blush',
      accentColor: '#ec4899',
      drawOverlay(ctx, w, h) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        const wash = ctx.createLinearGradient(0, 0, 0, h);
        wash.addColorStop(0, 'rgba(255, 182, 213, 0.15)');
        wash.addColorStop(1, 'rgba(244, 114, 182, 0.19)');
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, w, h);

        [0.3, 0.7].forEach((xPos) => {
          const blush = ctx.createRadialGradient(w * xPos, h * 0.62, 0, w * xPos, h * 0.62, Math.min(w, h) * 0.36);
          blush.addColorStop(0, 'rgba(255, 118, 175, 0.24)');
          blush.addColorStop(1, 'rgba(255, 118, 175, 0)');
          ctx.fillStyle = blush;
          ctx.fillRect(0, 0, w, h);
        });
        ctx.restore();
      },
    },
    {
      id: 'cyber-neon',
      name: 'Cyber Neon',
      tag: 'Future',
      description: 'Vibrant neon colours with a futuristic appearance.',
      cssFilter: 'contrast(1.28) saturate(1.65) brightness(1.02) hue-rotate(15deg)',
      overlayClass: 'overlay-cyber-neon',
      thumbClass: 'thumb-cyber-neon',
      accentColor: '#06b6d4',
      drawOverlay(ctx, w, h) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const neon = ctx.createLinearGradient(0, 0, w, h);
        neon.addColorStop(0, 'rgba(0, 245, 255, 0.23)');
        neon.addColorStop(0.5, 'rgba(168, 85, 247, 0.16)');
        neon.addColorStop(1, 'rgba(255, 0, 195, 0.25)');
        ctx.fillStyle = neon;
        ctx.fillRect(0, 0, w, h);

        // Subtle cyan/magenta edge glow
        const leftGlow = ctx.createLinearGradient(0, 0, w * 0.25, 0);
        leftGlow.addColorStop(0, 'rgba(0, 245, 255, 0.22)');
        leftGlow.addColorStop(1, 'rgba(0, 245, 255, 0)');
        ctx.fillStyle = leftGlow;
        ctx.fillRect(0, 0, w, h);

        const rightGlow = ctx.createLinearGradient(w, 0, w * 0.75, 0);
        rightGlow.addColorStop(0, 'rgba(255, 0, 195, 0.22)');
        rightGlow.addColorStop(1, 'rgba(255, 0, 195, 0)');
        ctx.fillStyle = rightGlow;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      },
    },
    {
      id: 'golden-hour',
      name: 'Golden Hour',
      tag: 'Sunlit',
      description: 'Warm sunlight effect with enhanced brightness and golden tones.',
      cssFilter: 'brightness(1.12) contrast(1.08) saturate(1.32) sepia(0.22)',
      overlayClass: 'overlay-golden-hour',
      thumbClass: 'thumb-golden-hour',
      accentColor: '#f59e0b',
      drawOverlay(ctx, w, h) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const sunFlare = ctx.createRadialGradient(w * 0.82, h * 0.16, 0, w * 0.82, h * 0.16, Math.max(w, h) * 0.72);
        sunFlare.addColorStop(0, 'rgba(255, 214, 102, 0.45)');
        sunFlare.addColorStop(0.4, 'rgba(251, 146, 60, 0.22)');
        sunFlare.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = sunFlare;
        ctx.fillRect(0, 0, w, h);

        const warmWash = ctx.createLinearGradient(0, 0, w, h);
        warmWash.addColorStop(0, 'rgba(253, 186, 116, 0.14)');
        warmWash.addColorStop(1, 'rgba(245, 158, 11, 0.16)');
        ctx.fillStyle = warmWash;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      },
    },
  ];

  // DOM References
  const videoEl = document.getElementById('camera-video');
  const capturedImgEl = document.getElementById('captured-image');
  const captureCanvas = document.getElementById('capture-canvas');
  const liveOverlayEl = document.getElementById('live-filter-overlay');
  const shutterFlashEl = document.getElementById('shutter-flash');
  const placeholderEl = document.getElementById('camera-placeholder');
  const placeholderTitleEl = document.getElementById('placeholder-title');
  const placeholderMsgEl = document.getElementById('placeholder-message');
  const statusPillEl = document.getElementById('camera-status-pill');
  const facingBadgeEl = document.getElementById('facing-mode-badge');
  const capturedBadgeEl = document.getElementById('captured-badge');

  const activeFilterNameEl = document.getElementById('active-filter-name');
  const clearFilterBtn = document.getElementById('clear-filter-btn');
  const filterGridEl = document.getElementById('filter-grid');

  const startCameraBtn = document.getElementById('start-camera-btn');
  const takePhotoBtn = document.getElementById('take-photo-btn');
  const retakeBtn = document.getElementById('retake-btn');
  const switchCameraBtn = document.getElementById('switch-camera-btn');
  const savePhotoBtn = document.getElementById('save-photo-btn');
  const formatSelectEl = document.getElementById('format-select');
  const feedbackBannerEl = document.getElementById('feedback-banner');

  // Offscreen canvas storing the raw captured frame so filters can also be switched post-capture
  const rawFrameCanvas = document.createElement('canvas');

  // Application State
  const state = {
    stream: null,
    isCameraRunning: false,
    hasCapturedPhoto: false,
    selectedFilterId: null,
    facingMode: 'user',
    videoDevices: [],
    currentDeviceIndex: 0,
    feedbackTimeoutId: null,
  };

  function getSelectedFilter() {
    return FILTERS.find((f) => f.id === state.selectedFilterId) || null;
  }

  function showFeedback(message, type = 'info', autoHideMs = 4500) {
    if (state.feedbackTimeoutId) {
      clearTimeout(state.feedbackTimeoutId);
      state.feedbackTimeoutId = null;
    }

    feedbackBannerEl.className = `feedback-banner is-${type}`;
    feedbackBannerEl.textContent = message;
    feedbackBannerEl.hidden = false;

    if (autoHideMs > 0) {
      state.feedbackTimeoutId = setTimeout(() => {
        feedbackBannerEl.hidden = true;
      }, autoHideMs);
    }
  }

  function clearFeedback() {
    if (state.feedbackTimeoutId) {
      clearTimeout(state.feedbackTimeoutId);
      state.feedbackTimeoutId = null;
    }
    feedbackBannerEl.hidden = true;
  }

  function setStatusPill(text, variant) {
    statusPillEl.textContent = text;
    statusPillEl.className = `status-pill status-${variant}`;
  }

  function setPlaceholderState(title, htmlMessage) {
    placeholderTitleEl.textContent = title;
    placeholderMsgEl.innerHTML = htmlMessage;
  }

  function updateFacingBadge() {
    if (!state.isCameraRunning) {
      facingBadgeEl.hidden = true;
      return;
    }

    const activeDevice = state.videoDevices[state.currentDeviceIndex];
    let label = state.facingMode === 'environment' ? 'Rear Camera' : 'Front Camera';
    if (activeDevice && activeDevice.label) {
      const lower = activeDevice.label.toLowerCase();
      if (lower.includes('back') || lower.includes('rear') || lower.includes('environment')) {
        label = 'Rear Camera';
      } else if (lower.includes('front') || lower.includes('user')) {
        label = 'Front Camera';
      } else if (state.videoDevices.length > 1) {
        label = `Camera ${state.currentDeviceIndex + 1} of ${state.videoDevices.length}`;
      }
    }

    facingBadgeEl.textContent = label;
    facingBadgeEl.hidden = false;
  }

  function updateControls() {
    const startLabel = startCameraBtn.querySelector('span');
    if (state.isCameraRunning) {
      startLabel.textContent = 'Stop Camera';
    } else {
      startLabel.textContent = 'Start Camera';
    }

    takePhotoBtn.disabled = !state.isCameraRunning || state.hasCapturedPhoto;
    retakeBtn.disabled = !state.isCameraRunning || !state.hasCapturedPhoto;
    switchCameraBtn.disabled = !state.isCameraRunning || state.hasCapturedPhoto;
    savePhotoBtn.disabled = !state.hasCapturedPhoto;
  }

  function applyLiveFilter() {
    const filter = getSelectedFilter();

    // Update label and reset button
    if (filter) {
      activeFilterNameEl.textContent = filter.name;
      clearFilterBtn.hidden = false;
    } else {
      activeFilterNameEl.textContent = 'Original (No Filter)';
      clearFilterBtn.hidden = true;
    }

    // Highlight active filter card in gallery
    document.querySelectorAll('.filter-card').forEach((card) => {
      const isSelected = card.dataset.filterId === state.selectedFilterId;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
      const btn = card.querySelector('.filter-select-btn');
      if (btn) {
        btn.textContent = isSelected ? 'Selected' : 'Apply Filter';
      }
    });

    // Apply CSS filter + overlay to live video when live
    if (!state.hasCapturedPhoto) {
      videoEl.style.filter = filter ? filter.cssFilter : 'none';
      liveOverlayEl.className = filter ? `filter-overlay ${filter.overlayClass}` : 'filter-overlay';
    } else {
      // Captured photo already has filter baked into canvas; re-render if user switches filter post-capture
      videoEl.style.filter = 'none';
      liveOverlayEl.className = 'filter-overlay';
      renderCapturedCanvasFromRaw();
    }
  }

  function renderCapturedCanvasFromRaw() {
    if (!rawFrameCanvas.width || !rawFrameCanvas.height) return;

    const w = rawFrameCanvas.width;
    const h = rawFrameCanvas.height;
    captureCanvas.width = w;
    captureCanvas.height = h;

    const ctx = captureCanvas.getContext('2d');
    const filter = getSelectedFilter();

    ctx.save();
    ctx.clearRect(0, 0, w, h);
    if ('filter' in ctx) {
      ctx.filter = filter ? filter.cssFilter : 'none';
    }
    ctx.drawImage(rawFrameCanvas, 0, 0, w, h);
    ctx.restore();

    if (filter && typeof filter.drawOverlay === 'function') {
      filter.drawOverlay(ctx, w, h);
    }

    capturedImgEl.src = captureCanvas.toDataURL('image/png');
  }

  function buildFilterThumbSvg(filter) {
    // Stylized minimal portrait silhouette SVG so each thumbnail clearly demonstrates the filter mood
    return `
      <svg class="thumb-portrait" viewBox="0 0 200 125" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="glow-${filter.id}" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="125" fill="url(#glow-${filter.id})" />
        <circle cx="158" cy="28" r="22" fill="#ffffff" fill-opacity="0.18" />
        <circle cx="42" cy="96" r="28" fill="#ffffff" fill-opacity="0.12" />
        <circle cx="100" cy="48" r="21" fill="#ffffff" fill-opacity="0.88" />
        <path d="M58 125 C58 92, 142 92, 142 125 Z" fill="#ffffff" fill-opacity="0.86" />
        <circle cx="100" cy="48" r="21" fill="${filter.accentColor}" fill-opacity="0.14" />
      </svg>
    `;
  }

  function renderFilterGallery() {
    filterGridEl.innerHTML = '';

    FILTERS.forEach((filter) => {
      const card = document.createElement('article');
      card.className = `filter-card ${filter.thumbClass}`;
      card.dataset.filterId = filter.id;
      card.setAttribute('role', 'listitem');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-pressed', 'false');

      card.innerHTML = `
        <div class="filter-thumb">
          <div class="thumb-scene">
            ${buildFilterThumbSvg(filter)}
          </div>
          <span class="thumb-badge">${filter.tag}</span>
        </div>
        <div class="filter-meta">
          <h3 class="filter-name">${filter.name}</h3>
          <p class="filter-desc">${filter.description}</p>
        </div>
        <button type="button" class="filter-select-btn">Apply Filter</button>
      `;

      const selectThisFilter = () => {
        state.selectedFilterId = filter.id;
        applyLiveFilter();
      };

      card.addEventListener('click', selectThisFilter);
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectThisFilter();
        }
      });

      filterGridEl.appendChild(card);
    });
  }

  async function refreshVideoDevices(activeTrack) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      state.videoDevices = devices.filter((d) => d.kind === 'videoinput');
      if (activeTrack && activeTrack.getSettings) {
        const activeId = activeTrack.getSettings().deviceId;
        const idx = state.videoDevices.findIndex((d) => d.deviceId === activeId);
        if (idx >= 0) {
          state.currentDeviceIndex = idx;
        }
      }
    } catch {
      // Ignore enumerateDevices errors gracefully
    }
  }

  function stopCameraStream() {
    if (state.stream) {
      state.stream.getTracks().forEach((track) => track.stop());
      state.stream = null;
    }
    videoEl.srcObject = null;
    videoEl.hidden = true;
    capturedImgEl.hidden = true;
    capturedBadgeEl.hidden = true;
    placeholderEl.hidden = false;
    liveOverlayEl.className = 'filter-overlay';

    state.isCameraRunning = false;
    state.hasCapturedPhoto = false;
    setStatusPill('Camera Off', 'idle');
    setPlaceholderState(
      'Camera Paused',
      'Click <strong>Start Camera</strong> whenever you are ready to jump back into your live preview.'
    );
    updateFacingBadge();
    updateControls();
  }

  async function startCamera(constraintOverride = null) {
    clearFeedback();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatusPill('Unavailable', 'error');
      setPlaceholderState(
        'Camera API Unavailable',
        'Your browser does not support webcam access here, or the page is not running in a secure context (HTTPS / localhost).'
      );
      showFeedback('Webcam access requires a modern browser on HTTPS or localhost.', 'error', 0);
      return;
    }

    // Stop any previous tracks cleanly before opening a new stream
    if (state.stream) {
      state.stream.getTracks().forEach((track) => track.stop());
      state.stream = null;
    }

    const videoConstraints = constraintOverride || {
      facingMode: { ideal: state.facingMode },
      width: { ideal: 1280 },
      height: { ideal: 960 },
    };

    try {
      setStatusPill('Connecting...', 'idle');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraints,
        audio: false,
      });

      state.stream = stream;
      state.isCameraRunning = true;
      state.hasCapturedPhoto = false;

      videoEl.srcObject = stream;
      videoEl.hidden = false;
      capturedImgEl.hidden = true;
      capturedBadgeEl.hidden = true;
      placeholderEl.hidden = true;

      // Mirror preview for front-facing camera
      const track = stream.getVideoTracks()[0];
      const settings = track && track.getSettings ? track.getSettings() : {};
      if (settings.facingMode) {
        state.facingMode = settings.facingMode;
      }
      videoEl.classList.toggle('is-mirrored', state.facingMode !== 'environment');

      await videoEl.play();
      await refreshVideoDevices(track);

      setStatusPill('Live', 'live');
      updateFacingBadge();
      updateControls();
      applyLiveFilter();
    } catch (error) {
      state.isCameraRunning = false;
      state.hasCapturedPhoto = false;
      videoEl.hidden = true;
      placeholderEl.hidden = false;
      setStatusPill('Camera Blocked', 'error');
      updateControls();

      let title = 'Unable to Access Camera';
      let msg = 'Please check your camera connection and browser permissions, then click <strong>Start Camera</strong> to try again.';

      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        title = 'Camera Permission Required';
        msg = 'Webcam access was denied. Please allow camera permission in your browser address bar, then click <strong>Start Camera</strong>.';
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        title = 'No Camera Detected';
        msg = 'No webcam was found on this device. Connect a camera and click <strong>Start Camera</strong> to retry.';
      } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
        title = 'Camera Is In Use';
        msg = 'Your camera appears to be in use by another app. Close the other app and click <strong>Start Camera</strong>.';
      }

      setPlaceholderState(title, msg);
      showFeedback(`${title}: ${error.message || 'Check camera permissions and availability.'}`, 'error', 0);
    }
  }

  function triggerShutterFlash() {
    shutterFlashEl.classList.remove('is-flashing');
    // Force reflow so rapid captures re-trigger the flash animation
    void shutterFlashEl.offsetWidth;
    shutterFlashEl.classList.add('is-flashing');
  }

  function takePhoto() {
    if (!state.isCameraRunning || !videoEl.videoWidth || !videoEl.videoHeight) {
      showFeedback('Camera is still warming up. Please try again in a moment.', 'info');
      return;
    }

    const w = videoEl.videoWidth;
    const h = videoEl.videoHeight;
    rawFrameCanvas.width = w;
    rawFrameCanvas.height = h;

    const rawCtx = rawFrameCanvas.getContext('2d');
    rawCtx.save();
    if (state.facingMode !== 'environment') {
      rawCtx.translate(w, 0);
      rawCtx.scale(-1, 1);
    }
    rawCtx.drawImage(videoEl, 0, 0, w, h);
    rawCtx.restore();

    state.hasCapturedPhoto = true;
    triggerShutterFlash();

    videoEl.hidden = true;
    capturedImgEl.hidden = false;
    capturedBadgeEl.hidden = false;

    applyLiveFilter();
    setStatusPill('Captured', 'captured');
    updateControls();

    const activeFilter = getSelectedFilter();
    const filterLabel = activeFilter ? activeFilter.name : 'Original (No Filter)';
    showFeedback(`Photo captured with "${filterLabel}". Click Save Photo to download or Retake to shoot again.`, 'info', 4000);
  }

  function retakePhoto() {
    if (!state.isCameraRunning) return;

    state.hasCapturedPhoto = false;
    capturedImgEl.hidden = true;
    capturedBadgeEl.hidden = true;
    videoEl.hidden = false;

    applyLiveFilter();
    setStatusPill('Live', 'live');
    updateControls();
    clearFeedback();
  }

  async function switchCamera() {
    if (!state.isCameraRunning) return;

    await refreshVideoDevices(state.stream?.getVideoTracks()[0]);

    if (state.videoDevices.length > 1) {
      state.currentDeviceIndex = (state.currentDeviceIndex + 1) % state.videoDevices.length;
      const nextDevice = state.videoDevices[state.currentDeviceIndex];
      const lowerLabel = (nextDevice.label || '').toLowerCase();
      if (lowerLabel.includes('back') || lowerLabel.includes('rear') || lowerLabel.includes('environment')) {
        state.facingMode = 'environment';
      } else {
        state.facingMode = 'user';
      }

      await startCamera({
        deviceId: { exact: nextDevice.deviceId },
        width: { ideal: 1280 },
        height: { ideal: 960 },
      });
      showFeedback('Switched to another available camera.', 'info', 3000);
      return;
    }

    // Fallback: attempt exact facingMode switch for mobile browsers that hide devices until queried
    const nextFacing = state.facingMode === 'user' ? 'environment' : 'user';
    try {
      const probeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { exact: nextFacing } },
        audio: false,
      });
      probeStream.getTracks().forEach((t) => t.stop());
      state.facingMode = nextFacing;
      await startCamera({
        facingMode: { exact: nextFacing },
        width: { ideal: 1280 },
        height: { ideal: 960 },
      });
      showFeedback(`Switched to ${nextFacing === 'environment' ? 'rear' : 'front'} camera.`, 'info', 3000);
    } catch {
      showFeedback('Only one camera is available on this device.', 'info', 3500);
    }
  }

  function savePhoto() {
    if (!state.hasCapturedPhoto || !captureCanvas.width) return;

    const format = formatSelectEl.value === 'jpeg' ? 'jpeg' : 'png';
    const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const ext = format === 'jpeg' ? 'jpg' : 'png';

    const activeFilter = getSelectedFilter();
    const filterSlug = activeFilter ? activeFilter.id : 'original';
    const now = new Date();
    const stamp = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
      '-',
      String(now.getHours()).padStart(2, '0'),
      String(now.getMinutes()).padStart(2, '0'),
      String(now.getSeconds()).padStart(2, '0'),
    ].join('');

    const filename = `filterverse-${filterSlug}-${stamp}.${ext}`;

    captureCanvas.toBlob(
      (blob) => {
        if (!blob) {
          showFeedback('Failed to generate image file. Please try again.', 'error');
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        const filterLabel = activeFilter ? activeFilter.name : 'Original (No Filter)';
        showFeedback(`Photo saved successfully as ${filename} (${filterLabel})!`, 'success', 5500);
      },
      mimeType,
      0.94
    );
  }

  // Event Listeners
  startCameraBtn.addEventListener('click', () => {
    if (state.isCameraRunning) {
      stopCameraStream();
    } else {
      startCamera();
    }
  });

  takePhotoBtn.addEventListener('click', takePhoto);
  retakeBtn.addEventListener('click', retakePhoto);
  switchCameraBtn.addEventListener('click', switchCamera);
  savePhotoBtn.addEventListener('click', savePhoto);

  clearFilterBtn.addEventListener('click', () => {
    state.selectedFilterId = null;
    applyLiveFilter();
  });

  // Clean up camera stream on page unload
  window.addEventListener('beforeunload', () => {
    if (state.stream) {
      state.stream.getTracks().forEach((track) => track.stop());
    }
  });

  // Initialize Gallery and Initial UI State
  renderFilterGallery();
  updateControls();
  applyLiveFilter();
})();

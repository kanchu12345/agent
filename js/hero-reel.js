/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Multi-Source Hero Video Reel
   Seamlessly cross-fades srilanka.travel MP4 + 2 YouTube scenes (max 7.5s each)
   ========================================================================== */

(() => {
  'use strict';

  const mp4El = document.getElementById('hero-video-mp4');
  const yt1Wrap = document.getElementById('hero-yt-wrap-1');
  const yt2Wrap = document.getElementById('hero-yt-wrap-2');
  if (!mp4El) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const SCENE_MS = 7500; // Strict < 8s per scene
  let yt1Player = null;
  let yt2Player = null;
  let yt1Ready = false;
  let yt2Ready = false;

  // Curated scene start times (seconds) for variety on each loop
  const YT1_STARTS = [8, 28, 52, 78];
  const YT2_STARTS = [4, 24, 48, 72];
  let loopCount = 0;

  function setActive(layer) {
    mp4El.classList.toggle('is-active', layer === 'mp4');
    if (yt1Wrap) yt1Wrap.classList.toggle('is-active', layer === 'yt1');
    if (yt2Wrap) yt2Wrap.classList.toggle('is-active', layer === 'yt2');
  }

  function advanceReel(stepIdx) {
    const mod = stepIdx % 3;

    if (mod === 0) {
      setActive('mp4');
      try { mp4El.play().catch(() => {}); } catch {}
      if (yt1Ready && yt1Player) { try { yt1Player.pauseVideo(); } catch {} }
      if (yt2Ready && yt2Player) { try { yt2Player.pauseVideo(); } catch {} }
    } else if (mod === 1 && yt1Ready && yt1Player) {
      const startSec = YT1_STARTS[loopCount % YT1_STARTS.length];
      try {
        yt1Player.seekTo(startSec, true);
        yt1Player.playVideo();
      } catch {}
      setActive('yt1');
    } else if (mod === 2 && yt2Ready && yt2Player) {
      const startSec = YT2_STARTS[loopCount % YT2_STARTS.length];
      try {
        yt2Player.seekTo(startSec, true);
        yt2Player.playVideo();
      } catch {}
      setActive('yt2');
      loopCount += 1;
    } else {
      // Fallback smoothly to MP4 if a YouTube embed isn't ready yet
      setActive('mp4');
    }
  }

  let currentStep = 0;
  setActive('mp4');
  window.setInterval(() => {
    if (document.hidden) return;
    currentStep += 1;
    advanceReel(currentStep);
  }, SCENE_MS);

  // Load Official YouTube IFrame API asynchronously
  window.onYouTubeIframeAPIReady = () => {
    if (typeof YT === 'undefined' || !YT.Player) return;

    const baseVars = {
      autoplay: 0,
      controls: 0,
      mute: 1,
      loop: 1,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3
    };

    if (yt1Wrap) {
      yt1Player = new YT.Player('hero-yt-1', {
        videoId: 'OkLsh-4NokU',
        playerVars: { ...baseVars, start: 8, playlist: 'OkLsh-4NokU' },
        events: {
          onReady: (e) => {
            yt1Ready = true;
            try { e.target.mute(); } catch {}
          }
        }
      });
    }

    if (yt2Wrap) {
      yt2Player = new YT.Player('hero-yt-2', {
        videoId: '3UCDwkLETmM',
        playerVars: { ...baseVars, start: 4, playlist: '3UCDwkLETmM' },
        events: {
          onReady: (e) => {
            yt2Ready = true;
            try { e.target.mute(); } catch {}
          }
        }
      });
    }
  };

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.async = true;
  document.head.appendChild(tag);
})();

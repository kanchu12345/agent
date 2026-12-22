/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Multi-Source Hero Video Reel
   Seamlessly cross-fades srilanka.travel MP4 + 2 YouTube scenes (max 7.5s each)
   Zero black frames, zero YouTube pause icon flashes.
   ========================================================================== */

(() => {
  'use strict';

  const mp4El = document.getElementById('hero-video-mp4');
  const yt1Wrap = document.getElementById('hero-yt-wrap-1');
  const yt2Wrap = document.getElementById('hero-yt-wrap-2');
  if (!mp4El) return;

  // Ensure the crisp MP4 always stays active underneath as the seamless base layer
  mp4El.classList.add('is-active');
  try { mp4El.play().catch(() => {}); } catch {}

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const SCENE_MS = 7500; // Strict < 8s per scene
  let yt1Player = null;
  let yt2Player = null;
  let yt1Ready = false;
  let yt2Ready = false;
  let pendingReveal = null; // 'yt1' | 'yt2' | null

  const YT1_STARTS = [8, 28, 52, 78];
  const YT2_STARTS = [4, 24, 48, 72];
  let loopCount = 0;

  function showOnly(layer) {
    // MP4 always stays visible underneath (opacity 1) so no black flash can ever appear
    mp4El.classList.add('is-active');
    if (yt1Wrap) yt1Wrap.classList.toggle('is-active', layer === 'yt1');
    if (yt2Wrap) yt2Wrap.classList.toggle('is-active', layer === 'yt2');
  }

  function advanceReel(stepIdx) {
    const mod = stepIdx % 3;

    if (mod === 0) {
      pendingReveal = null;
      showOnly('mp4');
      try { mp4El.play().catch(() => {}); } catch {}
      // Fade out first, then pause offscreen so YouTube's pause icon is never visible
      window.setTimeout(() => {
        if (pendingReveal !== 'yt1' && yt1Ready && yt1Player) {
          try { yt1Player.pauseVideo(); } catch {}
        }
        if (pendingReveal !== 'yt2' && yt2Ready && yt2Player) {
          try { yt2Player.pauseVideo(); } catch {}
        }
      }, 1200);
    } else if (mod === 1 && yt1Ready && yt1Player) {
      pendingReveal = 'yt1';
      const startSec = YT1_STARTS[loopCount % YT1_STARTS.length];
      try {
        yt1Player.seekTo(startSec, true);
        yt1Player.playVideo();
      } catch {}
      // Safety fallback: only keep YT visible if it actually starts playing quickly
      window.setTimeout(() => {
        if (pendingReveal === 'yt1' && yt1Player.getPlayerState && yt1Player.getPlayerState() === 1) {
          showOnly('yt1');
        }
      }, 450);
    } else if (mod === 2 && yt2Ready && yt2Player) {
      pendingReveal = 'yt2';
      const startSec = YT2_STARTS[loopCount % YT2_STARTS.length];
      try {
        yt2Player.seekTo(startSec, true);
        yt2Player.playVideo();
      } catch {}
      window.setTimeout(() => {
        if (pendingReveal === 'yt2' && yt2Player.getPlayerState && yt2Player.getPlayerState() === 1) {
          showOnly('yt2');
        }
      }, 450);
      loopCount += 1;
    } else {
      pendingReveal = null;
      showOnly('mp4');
    }
  }

  let currentStep = 0;
  showOnly('mp4');
  window.setInterval(() => {
    if (document.hidden) return;
    currentStep += 1;
    advanceReel(currentStep);
  }, SCENE_MS);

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

    const handleState = (key) => (e) => {
      // 1 = PLAYING: safe to cross-fade in with zero black screen / pause icon
      if (e.data === 1 && pendingReveal === key) {
        showOnly(key);
      }
      // 3 = BUFFERING or 2 = PAUSED or 0 = ENDED: keep MP4 cleanly visible
      if ((e.data === 0 || e.data === 2 || e.data === 3) && pendingReveal === key) {
        showOnly('mp4');
      }
    };

    if (yt1Wrap) {
      yt1Player = new YT.Player('hero-yt-1', {
        videoId: 'OkLsh-4NokU',
        playerVars: { ...baseVars, start: 8, playlist: 'OkLsh-4NokU' },
        events: {
          onReady: (e) => {
            yt1Ready = true;
            try { e.target.mute(); } catch {}
          },
          onStateChange: handleState('yt1')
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
          },
          onStateChange: handleState('yt2')
        }
      });
    }
  };

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.async = true;
  document.head.appendChild(tag);
})();

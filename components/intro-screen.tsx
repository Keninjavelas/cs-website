"use client";

import { useEffect, useRef, useState } from "react";

export default function IntroScreen() {
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const dismiss = () => {
    setFading(true);
    setTimeout(() => setGone(true), 700);
  };

  const startVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.muted = false;
    video.play().catch(() => {
      // audio blocked — fall back to muted play
      video.muted = true;
      setMuted(true);
      video.play().catch(() => {});
    });
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.addEventListener("ended", dismiss);
    return () => video.removeEventListener("ended", dismiss);
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  if (gone) return null;

  return (
    <div
      className="intro-wrap"
      style={{ opacity: fading ? 0 : 1 }}
      aria-modal="true"
      role="dialog"
      aria-label="Intro video"
    >
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        ref={videoRef}
        className="intro-video"
        src="/Introduction.mp4"
        muted
        playsInline
        disablePictureInPicture
        preload="auto"
      />

      <div className="intro-grad-top" aria-hidden="true" />
      <div className="intro-grad-bottom" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />

      {/* Tap-to-play overlay — shown until user interacts */}
      {!started && (
        <button
          className="intro-tap-overlay"
          onClick={startVideo}
          aria-label="Tap to play intro"
        >
          <div className="tap-play-btn" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor" width="40" height="40">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <p className="tap-label">Tap to play</p>
        </button>
      )}

      {started && (
        <>
          <button onClick={dismiss} className="intro-skip" aria-label="Skip intro">
            Skip
          </button>
          <button
            onClick={toggleMute}
            className="intro-mute"
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? "🔇 Tap for sound" : "🔊 Sound on"}
          </button>
        </>
      )}

      <style jsx>{`
        .intro-wrap {
          position: fixed; inset: 0; z-index: 99999;
          background: #000; overflow: hidden; transition: opacity 0.7s ease;
        }
        .intro-video {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; object-position: center top;
        }
        .intro-grad-top {
          position: absolute; top: 0; left: 0; right: 0; height: 8%;
          background: linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%);
          pointer-events: none; z-index: 2;
        }
        .intro-grad-bottom {
          position: absolute; bottom: 0; left: 0; right: 0; height: 22%;
          background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%);
          pointer-events: none; z-index: 2;
        }
        .intro-vignette {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.35) 100%);
          pointer-events: none; z-index: 2;
        }
        .intro-tap-overlay {
          position: absolute; inset: 0; z-index: 10;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 16px;
          background: rgba(0,0,0,0.45); cursor: pointer;
          border: none; color: white;
          transition: background 0.2s;
        }
        .intro-tap-overlay:hover { background: rgba(0,0,0,0.35); }
        .tap-play-btn {
          width: 80px; height: 80px; border-radius: 9999px;
          background: rgba(255,255,255,0.15);
          border: 2px solid rgba(255,255,255,0.4);
          display: flex; align-items: center; justify-content: center;
          backdrop-filter: blur(8px);
          transition: transform 0.2s, background 0.2s;
        }
        .intro-tap-overlay:hover .tap-play-btn {
          transform: scale(1.08);
          background: rgba(255,255,255,0.22);
        }
        .tap-label {
          font-size: 0.9rem; font-weight: 500; letter-spacing: 0.06em;
          color: rgba(255,255,255,0.8); text-transform: uppercase;
        }
        .intro-skip {
          position: absolute; top: 20px; right: 24px; z-index: 10;
          padding: 8px 18px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.2);
          color: rgba(255,255,255,0.75); font-size: 0.8rem; font-weight: 500;
          letter-spacing: 0.04em; border-radius: 9999px; cursor: pointer;
          backdrop-filter: blur(8px);
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .intro-skip:hover {
          background: rgba(255,255,255,0.15); color: #fff;
          border-color: rgba(255,255,255,0.4);
        }
        .intro-mute {
          position: absolute; bottom: 28px; right: 24px; z-index: 10;
          padding: 8px 18px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.2);
          color: rgba(255,255,255,0.75); font-size: 0.8rem; font-weight: 500;
          letter-spacing: 0.04em; border-radius: 9999px; cursor: pointer;
          backdrop-filter: blur(8px);
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .intro-mute:hover {
          background: rgba(255,255,255,0.15); color: #fff;
          border-color: rgba(255,255,255,0.4);
        }
      `}</style>
    </div>
  );
}

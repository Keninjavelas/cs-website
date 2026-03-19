"use client";

import { useEffect, useRef, useState } from "react";

export default function IntroScreen() {
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const dismiss = () => {
    setFading(true);
    setTimeout(() => setGone(true), 700);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // canplay fires once enough data is buffered to start playing
    const onCanPlay = () => {
      video.muted = true;
      const p = video.play();
      if (p !== undefined) {
        p.then(() => {
          // playback started — unmute to get audio
          video.muted = false;
          setMuted(false);
        }).catch(() => {
          // autoplay blocked — stay muted, show button
          setMuted(true);
        });
      }
    };

    video.addEventListener("canplay", onCanPlay, { once: true });
    video.addEventListener("ended", dismiss);

    return () => {
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("ended", dismiss);
    };
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    // If video hasn't started yet, start it now (user gesture)
    if (video.paused) {
      video.muted = false;
      video.play().catch(() => {});
      setMuted(false);
    } else {
      video.muted = !video.muted;
      setMuted(video.muted);
    }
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
        autoPlay
        muted
        playsInline
        disablePictureInPicture
        preload="auto"
      />

      <div className="intro-grad-top" aria-hidden="true" />
      <div className="intro-grad-bottom" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />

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

'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const VIDEOS = ['/hero/hero.mp4', '/hero/1.mp4'];

/**
 * Hero background. A small still image is shown at once. The videos are added
 * only on wider screens, after the page has finished loading, so they never
 * delay the content or use mobile data.
 */
export function HeroVideo() {
  const [showVideo, setShowVideo] = useState(false);
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || !window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const start = () => { timer = setTimeout(() => setShowVideo(true), 1500); };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { window.removeEventListener('load', start); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!showVideo) return;
    const t = setInterval(() => setActive((p) => (p + 1) % VIDEOS.length), 8500);
    return () => clearInterval(t);
  }, [showVideo]);

  useEffect(() => {
    refs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === active) {
        vid.currentTime = 0;
        vid.play().catch(() => { /* autoplay can be blocked */ });
      } else {
        vid.pause();
      }
    });
  }, [active, showVideo]);

  return (
    <div className="absolute inset-0" style={{ overflow: 'clip', background: '#050B14' }}>
      <Image src="/hero/poster.webp" alt="" fill priority fetchPriority="high" sizes="100vw" quality={60} style={{ objectFit: 'cover' }} />
      {showVideo && VIDEOS.map((src, i) => (
        <video
          key={src}
          ref={(el) => { refs.current[i] = el; }}
          src={src}
          muted
          loop
          playsInline
          preload={i === 0 ? 'auto' : 'none'}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
        />
      ))}
    </div>
  );
}

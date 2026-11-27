"use client";

import Link from "next/link";
import Script from "next/script";
import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * S & A Attire — full-screen video hero
 *
 * Two videos fill the whole first screen. They switch automatically every
 * AUTO_SLIDE_MS milliseconds, and the arrows / swipe / progress bars let
 * visitors switch manually (which restarts the timer).
 * Auto-switching stops while paused and for prefers-reduced-motion users.
 *
 * Video files live in /public/videohero/ and are served from /videohero/...
 * Tip: compress them to ~1080p H.264 (under ~8 MB each) so they load fast.
 */

// Change this number to speed up / slow down the auto slide (6000 = 6s, 7000 = 7s).
const AUTO_SLIDE_MS = 7000;

// The order here is the order they play. "The Check Shirt" now comes first.
const VIDEOS = [
  {
    src: "/videohero/10330470-uhd_2160_3840_25fps.mp4",
    label: "The Check Shirt",
    alt: "S & A Attire SS26 campaign film, part one",
  },
  {
    src: "/videohero/4649852-uhd_2160_4096_30fps.mp4",
    label: "Urban Check SS26",
    alt: "S & A Attire SS26 campaign film, part two",
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const videoRefs = useRef([]);
  const touchStartX = useRef(null);
  const total = VIDEOS.length;

  const goTo = (i) => setIndex(((i % total) + total) % total);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  // Users who prefer reduced motion start paused (they can press play).
  useEffect(() => {
    if (reduceMotion) setPlaying(false);
  }, [reduceMotion]);

  // Auto-slide: restarts whenever the slide changes (including manual changes).
  useEffect(() => {
    if (!playing || total < 2) return;
    const id = setTimeout(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTO_SLIDE_MS);
    return () => clearTimeout(id);
  }, [index, playing, total]);

  // Only the active video plays; the others pause and rewind.
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === index) {
        if (playing) {
          const p = v.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } else {
          v.pause();
        }
      } else {
        v.pause();
        try {
          v.currentTime = 0;
        } catch (e) {
          /* metadata not loaded yet */
        }
      }
    });
  }, [index, playing]);

  function onTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e) {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) next();
    else prev();
  }

  const sequence = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const rise = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink text-paper"
      aria-label="S & A Attire — Featured Collection"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* SEO: structured data for the featured product drop.
          Ideally an Organization/WebSite JSON-LD block also lives once in
          app/layout.js — this Product block belongs next to the content it describes. */}
      <Script id="ld-product" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "The Check Shirt — Urban Check SS26",
          brand: { "@type": "Brand", name: "S & A Attire" },
          category: "Men's Shirts",
          image: "https://www.saattire.com/images/bestduuu.jpg",
          description:
            "Tailored men's check shirt from the S & A Attire SS26 Urban Check collection — built for the city, cut to move.",
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "PKR",
            availability: "https://schema.org/InStock",
            url: "https://www.saattire.com/shop?category=Check%20Shirts",
          },
        })}
      </Script>

      {/* ---------- Full-screen video track ---------- */}
      <div
        className="absolute inset-0 flex"
        style={{
          width: `${total * 100}%`,
          transform: `translateX(-${(index * 100) / total}%)`,
          transition: reduceMotion ? "none" : "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="S & A Attire campaign films"
      >
        {VIDEOS.map((v, i) => (
          <div
            key={v.src}
            className="relative h-full"
            style={{ width: `${100 / total}%` }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
            aria-hidden={i !== index}
          >
            <video
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              src={v.src}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: "center 25%" }}
              muted
              loop
              playsInline
              autoPlay={i === 0 && !reduceMotion}
              preload="auto"
              aria-label={v.alt}
              tabIndex={-1}
            />
          </div>
        ))}
      </div>

      {/* Readability overlay (soft, bottom-weighted) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/35"
      />

      {/* ---------- Top strip ---------- */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-4 sm:py-5 font-sans text-[11px] sm:text-xs uppercase tracking-widest2 text-paper/85">
        <p className="max-w-[16rem] sm:max-w-none leading-relaxed">
          Fashion cut for the city that never sits still.
        </p>
        <p className="hidden sm:block">New Collection 2026</p>
      </div>

      {/* ---------- Content ---------- */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 lg:px-12 pb-28 sm:pb-12 lg:pb-14"
        variants={sequence}
        initial="hidden"
        animate="show"
      >
        <div className="max-w-2xl">
          <motion.p
            variants={rise}
            className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-widest2 text-paper/85 mb-4"
          >
            Featured Drop — {VIDEOS[index].label}
          </motion.p>

          {/* Brand lockup: big "S & A" with "ATTIRE" set between two thin rules */}
          <motion.h1
            variants={rise}
            className="font-display font-medium leading-[0.9] tracking-tight text-[4.75rem] sm:text-[7rem] lg:text-[8.5rem] xl:text-[9.5rem]"
          >
            S&nbsp;&amp;&nbsp;A
          </motion.h1>
          <span className="sr-only">S &amp; A Attire — Clothing Outlet for Men and Women, Karachi</span>

          <motion.div variants={rise} className="mt-4 sm:mt-5 flex items-center gap-4 sm:gap-5" aria-hidden="true">
            <span className="h-px w-10 sm:w-16 lg:w-20 bg-paper/70" />
            <span className="font-display text-2xl sm:text-4xl lg:text-5xl font-normal uppercase tracking-[0.35em] pl-[0.35em] text-paper">
              Attire
            </span>
            <span className="h-px flex-1 max-w-[5rem] sm:max-w-[8rem] bg-paper/30" />
          </motion.div>

          <motion.p
            variants={rise}
            className="mt-6 max-w-md font-sans text-base sm:text-lg leading-relaxed text-paper/90"
          >
            Fashion for men and women — everyday essentials and statement pieces, all in one outlet.
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4"
          >
            <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={{ y: 0 }}>
              <Link
                href="/shop"
                className="block text-center bg-paper text-ink px-8 sm:px-10 py-4 font-sans text-xs sm:text-[13px] font-medium uppercase tracking-widest2 hover:bg-rust hover:text-paper transition-colors focus-ring"
              >
                Shop Collection
              </Link>
            </motion.div>
            <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={{ y: 0 }}>
              <Link
                href="/shop?category=Check%20Shirts"
                className="block text-center border border-paper/80 text-paper px-8 sm:px-10 py-4 font-sans text-xs sm:text-[13px] font-medium uppercase tracking-widest2 hover:bg-paper hover:text-ink transition-colors focus-ring"
              >
                Explore Check Shirts
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* ---------- Slider controls ---------- */}
      <div className="absolute z-30 bottom-5 sm:bottom-12 lg:bottom-14 right-5 sm:right-8 lg:right-12 flex items-center gap-3 sm:gap-4">
        {/* Progress bars — the active one fills over AUTO_SLIDE_MS */}
        <div className="hidden sm:flex items-center gap-2 mr-2" role="tablist" aria-label="Choose video">
          {VIDEOS.map((v, i) => (
            <button
              key={v.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show video ${i + 1}`}
              onClick={() => goTo(i)}
              className="relative h-[3px] w-12 bg-paper/35 overflow-hidden focus-ring"
            >
              {i === index && (
                <motion.span
                  key={`${index}-${playing}`}
                  className="absolute inset-y-0 left-0 bg-paper"
                  initial={{ width: playing && !reduceMotion ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={
                    playing && !reduceMotion
                      ? { duration: AUTO_SLIDE_MS / 1000, ease: "linear" }
                      : { duration: 0 }
                  }
                />
              )}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause video and auto slide" : "Play video and auto slide"}
          className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center border border-paper/70 text-paper hover:bg-paper hover:text-ink transition-colors focus-ring"
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="5" y="4" width="5" height="16" />
              <rect x="14" y="4" width="5" height="16" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6 4l14 8-14 8z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous video"
          className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center border border-paper/70 text-paper hover:bg-paper hover:text-ink transition-colors focus-ring"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next video"
          className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center bg-paper text-ink hover:bg-rust hover:text-paper transition-colors focus-ring"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
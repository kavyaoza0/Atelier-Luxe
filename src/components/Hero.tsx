import React, { useState, useRef } from 'react';
import { ArrowUpRight, ArrowDown, Eye, Compass, MoveDown } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { StaggeredHeading } from './StaggeredHeading';
import { useCursor } from '../context/CursorContext';
import { Magnetic } from './Magnetic';

interface HeroProps {
  onExploreWork: () => void;
  onDiscoverApproach: () => void;
  onTraverseSpace?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onDiscoverApproach, onTraverseSpace }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { setCursor, resetCursor } = useCursor();
  const heroRef = useRef<HTMLElement>(null);

  // Motion transition cubic-bezier tuple
  const luxuryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Scroll tracking across the hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Layered parallax transformations for subtle, architectural depth
  // Top Folio Kicker Strip: drifts slightly upward and softly fades out as you descend
  const kickerY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '-28px']);
  const kickerOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.2]);

  // Left Column Typography: Multi-tiered Parallax Planes
  const textColumnY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '-42px']);
  const textColumnOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);
  const microKickerY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '-18px']);
  const headlineParallaxY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '-26px']);
  const subHeadlineParallaxY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '-14px']);

  // Right Column: Architectural Photography Frame counter-motion (heavier mass, floats downward relative to scroll)
  const imageFrameY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '48px']);
  const imageCaptionY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '20px']);

  // Photographic Window Parallax: subtle internal image translation creating an optical depth-of-field
  const imageInnerY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0%', '0%'] : ['-3%', '7%']);
  const imageInnerScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1.02, 1.07]);

  // Subtle Background Architectural Geometry (Deepest Layer)
  const bgGridY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '80px']);
  const bgGridOpacity = useTransform(scrollYProgress, [0, 0.8], [0.25, 0.04]);

  // Lightweight Background Image Parallax Transformations
  const bgImageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0%', '0%'] : ['-4%', '12%']);
  const bgImageScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1.02, 1.02] : [1.02, 1.1]);
  const bgImageOpacity = useTransform(scrollYProgress, [0, 0.85], [0.065, 0.015]);

  // Hero Bottom Editorial Metadata Strip
  const bottomStripY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0px', '0px'] : ['0px', '-18px']);
  const bottomStripOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.3]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-5 sm:px-8 md:px-10 lg:px-12 flex flex-col justify-between max-w-[1440px] mx-auto overflow-hidden"
    >
      {/* Lightweight Architectural Parallax Background Image Layer */}
      <motion.div
        style={{ y: bgImageY, opacity: bgImageOpacity }}
        className="absolute inset-0 -top-12 -bottom-12 pointer-events-none z-0 overflow-hidden select-none will-change-transform"
        aria-hidden="true"
      >
        <motion.img
          src="/images/materials_tactile_macro_1791807470321.jpg"
          alt=""
          style={{ scale: bgImageScale }}
          className="w-full h-full object-cover object-center filter grayscale contrast-125 mix-blend-multiply dark:invert dark:mix-blend-screen dark:opacity-50"
          onError={(e) => {
            const target = e.currentTarget;
            const fallback = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';
            if (target.src !== fallback) target.src = fallback;
          }}
          referrerPolicy="no-referrer"
        />
        {/* Soft atmospheric gradient masks for seamless aesthetic integration */}
        <div className="absolute inset-0 bg-gradient-to-b from-canvas via-transparent to-canvas/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-canvas via-transparent to-canvas" />
      </motion.div>

      {/* Subtle Background Architectural Depth Layer */}
      <motion.div
        style={{ y: bgGridY, opacity: bgGridOpacity }}
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="absolute left-[38%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ink/[0.06] to-transparent hidden md:block" />
        <div className="absolute right-[4%] top-1/4 w-[420px] h-[340px] border border-ink/[0.05] hidden lg:block" />
      </motion.div>

      {/* Editorial Folio Kicker Strip with Parallax */}
      <motion.div
        style={{ y: kickerY, opacity: kickerOpacity }}
        className="z-10 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: luxuryEase }}
          className="flex items-center justify-between border-b border-ink/10 pb-3 pt-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-muted"
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-ink">00</span>
            <span aria-hidden="true" className="opacity-35">/</span>
            <span className="truncate max-w-[220px] sm:max-w-none">Interior Architecture Archive</span>
          </div>
          <div className="hidden sm:flex items-center gap-2.5 font-mono text-[10px]">
            <Compass className="w-3 h-3 text-muted" />
            <span>23°02&apos;N 72°34&apos;E · Ahmedabad</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Editorial Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-end pt-6 sm:pt-8 md:pt-10 mb-6 sm:mb-8 relative z-10">
        {/* Left Column: Typographic Monumentality with Multi-Layer Parallax */}
        <motion.div
          style={{ y: textColumnY, opacity: textColumnOpacity }}
          className="lg:col-span-7 flex flex-col justify-between z-10 will-change-transform"
        >
          <div className="mb-3 sm:mb-4">
            <motion.div style={{ y: microKickerY }}>
              <motion.span
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: luxuryEase }}
                className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] sm:tracking-[0.28em] font-mono text-muted block mb-3.5 sm:mb-5"
              >
                Atelier / 08 · Spatial Practice
              </motion.span>
            </motion.div>

            {/* Staggered Headline Lines with Parallax */}
            <motion.div style={{ y: headlineParallaxY }}>
              <StaggeredHeading
                as="h1"
                lines={[
                  { text: "Spaces that feel" },
                  { text: "like they belong" },
                  { text: "to you.", italic: true, className: "font-light text-ink-soft" },
                ]}
                animateOnMount={true}
                delay={0.35}
                staggerDelay={0.16}
                duration={0.95}
                className="text-[2.35rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] font-serif font-light leading-[1.06] sm:leading-[1.03] tracking-[-0.02em] text-ink text-balance"
              />
            </motion.div>
          </div>

          <motion.div style={{ y: subHeadlineParallaxY }} className="pt-3 sm:pt-7 max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.78, ease: luxuryEase }}
              className="text-sm sm:text-lg text-ink-soft/85 font-light leading-relaxed mb-6 sm:mb-9"
            >
              Considered interiors. Honest natural materials. Quiet spaces shaped around the rhythm of everyday life.
            </motion.p>

            {/* Primary CTA Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.92, ease: luxuryEase }}
              className="flex flex-wrap items-center gap-5 sm:gap-7 pt-1 sm:pt-2"
            >
              <Magnetic strength={0.28} maxDisplacement={5}>
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-medium bg-ink text-canvas hover:bg-ink-soft transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Monograph</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </Magnetic>

              <Magnetic strength={0.25} maxDisplacement={5}>
                <button
                  type="button"
                  onClick={onTraverseSpace}
                  className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-ink py-2 border-b border-ink/35 hover:border-ink transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Traverse 3D Space</span>
                  <MoveDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                </button>
              </Magnetic>

              <button
                type="button"
                onClick={onDiscoverApproach}
                className="group hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-medium text-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Our approach</span>
                <ArrowDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Column: High-Fidelity Architectural Photography Container with Counter-Parallax */}
        <motion.div
          style={{ y: imageFrameY }}
          className="lg:col-span-5 relative mt-2 lg:mt-0 will-change-transform z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98, y: shouldReduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.4, ease: luxuryEase }}
          >
            <div
              className="relative aspect-[4/3] lg:aspect-[5/4] xl:aspect-[4/3] w-full overflow-hidden bg-stone shadow-[0_24px_60px_rgba(0,0,0,0.12)] border border-ink/10 group select-none cursor-pointer"
              onClick={() => setIsFocusMode(!isFocusMode)}
              onMouseEnter={() => setCursor('inspect', isFocusMode ? 'Normal View' : 'Focus Study')}
              onMouseLeave={resetCursor}
            >
              {!imageError ? (
                <motion.div
                  style={{ y: imageInnerY, scale: imageInnerScale }}
                  className="w-full h-full will-change-transform"
                >
                  <img
                    src="/images/hero_architectural_interior_1791807419701.jpg"
                    alt="Contemporary minimalist living pavilion with travertine plinth and serene natural morning daylight"
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      isFocusMode ? 'scale-105 brightness-105 contrast-[1.03]' : 'scale-100'
                    } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    onLoad={() => setImageLoaded(true)}
                    onError={(e) => {
                      const target = e.currentTarget;
                      const fallback = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85';
                      if (target.src !== fallback) {
                        target.src = fallback;
                      } else {
                        setImageError(true);
                      }
                    }}
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ) : (
                <div className="w-full h-full bg-stone flex items-center justify-center p-8 text-center text-muted">
                  <p className="text-xs uppercase tracking-[0.18em] font-serif">Contemporary Architectural Sanctuary</p>
                </div>
              )}

              {/* Subtle Interactive Focus Action Overlay */}
              <div className="absolute bottom-3 right-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFocusMode(!isFocusMode);
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-mono text-[#F6F3ED] bg-[#181613]/75 hover:bg-[#181613] px-3 py-1.5 backdrop-blur-md transition-colors cursor-pointer"
                  title="Toggle daylight focus"
                >
                  <Eye className="w-3 h-3 text-[#EAE4DA]" />
                  <span>{isFocusMode ? 'Normal' : 'Focus Study'}</span>
                </button>
              </div>
            </div>

            <motion.div
              style={{ y: imageCaptionY }}
              className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-mono text-muted"
            >
              <span>Plate 01 · Morning Solar Path</span>
              <span className="hidden sm:inline">Honed Travertine &amp; Plaster</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Hero Bottom Editorial Metadata Strip with Parallax */}
      <motion.div
        style={{ y: bottomStripY, opacity: bottomStripOpacity }}
        className="z-10 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: luxuryEase }}
          className="pt-5 border-t border-ink/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4 text-[10px] sm:text-[11px] text-muted tracking-[0.18em] sm:tracking-[0.2em] uppercase font-medium"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Interior Architecture &amp; Design</span>
            <span aria-hidden="true" className="opacity-35 hidden sm:inline">·</span>
            <span className="hidden sm:inline">Bespoke Residential Commissions</span>
          </div>

          <div className="flex items-center gap-6">
            <span>Ahmedabad · Working Everywhere</span>
            <button
              type="button"
              onClick={onTraverseSpace}
              className="hidden md:inline-flex items-center gap-2 text-ink hover:text-muted pb-0.5 border-b border-ink/30 hover:border-ink transition-colors group cursor-pointer"
            >
              <span className="font-medium tracking-[0.18em]">Traverse 3D space</span>
              <MoveDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

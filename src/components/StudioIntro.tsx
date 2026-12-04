import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { StaggeredHeading } from './StaggeredHeading';
import { Magnetic } from './Magnetic';
import { StaggerSection, StaggerItem } from './StaggerSection';

interface StudioIntroProps {
  onOpenAbout: () => void;
}

export const StudioIntro: React.FC<StudioIntroProps> = ({ onOpenAbout }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <StaggerSection id="studio" className="py-16 sm:py-28 md:py-36 lg:py-40 bg-canvas border-t border-ink/10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Section Identifier & Folio */}
        <StaggerItem
          step={0}
          className="flex items-center justify-between mb-8 sm:mb-14 md:mb-16 pb-4 border-b border-ink/10 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] font-medium text-muted"
        >
          <span>01 — The Studio</span>
          <span className="hidden sm:inline font-mono">Ahmedabad Heritage &amp; Minimalist Discourse</span>
        </StaggerItem>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-16 items-start">
          {/* Left: Oversized Statement */}
          <StaggerItem step={1} className="lg:col-span-7">
            <StaggeredHeading
              as="h2"
              lines={[
                { text: 'Good design is' },
                { text: 'felt before it' },
                { text: 'is understood.', italic: true },
              ]}
              delay={0.15}
              staggerDelay={0.15}
              duration={0.9}
              className="text-3xl sm:text-5xl md:text-6xl font-serif font-light leading-[1.08] text-ink tracking-[-0.015em] text-balance"
            />

            <div className="pt-6 sm:pt-8 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-muted flex flex-wrap items-center gap-3">
              <span>Est. 2018</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>Commission Only</span>
              <span aria-hidden="true" className="opacity-40 hidden sm:inline">·</span>
              <span className="text-ink/70 hidden sm:inline">23°01&apos;N 72°34&apos;E</span>
            </div>

            {/* Clean Unobstructed Architectural Vignette */}
            <div className="mt-8 sm:mt-10 max-w-lg hidden sm:block">
              <div className="overflow-hidden bg-stone border border-ink/10 group shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                  transition={shouldReduceMotion ? undefined : { repeat: Infinity, duration: 9, ease: 'easeInOut' }}
                  className="relative aspect-[16/10] overflow-hidden"
                >
                  <img
                    src="/images/detail_travertine_joinery_1791808649499.jpg"
                    alt="Travertine and plaster architectural shadow gap joint"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      const target = e.currentTarget;
                      const fallback = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85';
                      if (target.src !== fallback) target.src = fallback;
                    }}
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-mono text-muted">
                <span>Plate 01-B · 10mm Recessed Shadow Gap</span>
                <span>Travertine &amp; Lime</span>
              </div>
            </div>
          </StaggerItem>

          {/* Right: Supporting Journal Prose Container */}
          <StaggerItem step={2} className="lg:col-span-5 pt-2 lg:pt-4 space-y-6 sm:space-y-8">
            <p className="text-base sm:text-xl text-ink/90 font-light leading-relaxed">
              We create thoughtful interiors where architecture, material, light, and everyday life come together. Every decision is intentional, every detail considered, and every space designed to feel unmistakably personal.
            </p>

            <p className="text-sm sm:text-base text-muted font-light leading-relaxed">
              Grounded in the architectural heritage of Ahmedabad and informed by European minimalism, our practice approaches interior environments not as decorative staging, but as enduring shelters for quiet contemplation and shared ritual.
            </p>

            <div className="pt-2">
              <Magnetic strength={0.3} maxDisplacement={6}>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-ink pb-1.5 border-b border-ink hover:text-muted hover:border-muted transition-colors cursor-pointer"
                >
                  <span>Read Studio Monograph</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </Magnetic>
            </div>

            {/* Mobile architectural image */}
            <div className="sm:hidden pt-2">
              <div className="overflow-hidden bg-stone border border-ink/10">
                <div className="relative aspect-[16/10]">
                  <img
                    src="/images/detail_travertine_joinery_1791808649499.jpg"
                    alt="Travertine and plaster architectural shadow gap joint"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      const fallback = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85';
                      if (target.src !== fallback) target.src = fallback;
                    }}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.18em] font-mono text-muted">
                Plate 01-B · 10mm Recessed Shadow Gap Detail
              </div>
            </div>
          </StaggerItem>
        </div>

        {/* Editorial Architectural Dimension Strip */}
        <StaggerItem
          step={3}
          className="mt-12 sm:mt-20 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-5 sm:gap-x-6 sm:gap-y-7 md:gap-0 pt-7 sm:pt-8 border-t border-ink/10 md:divide-x md:divide-ink/10 text-ink-soft"
        >
          <div className="md:pr-8 pt-1 md:pt-0 group">
            <span className="text-[10px] uppercase tracking-[0.22em] font-mono text-muted block mb-1.5">Discipline</span>
            <span className="font-serif text-base sm:text-lg md:text-2xl font-light text-ink">Interior Architecture</span>
          </div>
          <div className="md:px-8 pt-1 md:pt-0 group">
            <span className="text-[10px] uppercase tracking-[0.22em] font-mono text-muted block mb-1.5">Atmosphere</span>
            <span className="font-serif text-base sm:text-lg md:text-2xl font-light text-ink">Tactile &amp; Restrained</span>
          </div>
          <div className="md:px-8 pt-3 border-t border-ink/10 md:border-t-0 md:pt-0 group">
            <span className="text-[10px] uppercase tracking-[0.22em] font-mono text-muted block mb-1.5">Geography</span>
            <span className="font-serif text-base sm:text-lg md:text-2xl font-light text-ink">India &amp; Global</span>
          </div>
          <div className="md:pl-8 pt-3 border-t border-ink/10 md:border-t-0 md:pt-0 group">
            <span className="text-[10px] uppercase tracking-[0.22em] font-mono text-muted block mb-1.5">Commission</span>
            <span className="font-serif text-base sm:text-lg md:text-2xl font-light text-ink">Select Residencies</span>
          </div>
        </StaggerItem>
      </div>
    </StaggerSection>
  );
};

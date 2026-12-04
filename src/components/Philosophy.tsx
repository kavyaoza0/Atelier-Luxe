import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { StaggeredHeading } from './StaggeredHeading';
import { StaggerSection, StaggerItem } from './StaggerSection';

export const Philosophy: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const tenets = [
    {
      id: '01',
      num: 'Tenet I',
      title: 'Quietude',
      text: 'Spaces that quiet the senses from outside noise, offering acoustic and mental sanctuary.',
    },
    {
      id: '02',
      num: 'Tenet II',
      title: 'Patina',
      text: 'Surfaces that gain grace and character over time rather than requiring disposable replacement.',
    },
    {
      id: '03',
      num: 'Tenet III',
      title: 'Proportion',
      text: 'Classical geometric harmonies that feel instinctively balanced and restful to human perception.',
    },
    {
      id: '04',
      num: 'Tenet IV',
      title: 'Void & Light',
      text: 'Negative space treated not as an emptiness, but as a deliberate volume bathed in sculpted light.',
    },
  ];

  return (
    <StaggerSection id="philosophy" className="py-16 sm:py-24 md:py-36 lg:py-44 bg-stone text-ink border-t border-ink/10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Folio Header with Animated Hairline Datum */}
        <StaggerItem step={0} className="relative pb-5 sm:pb-6 mb-8 sm:mb-12">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.26em] text-muted">
            <span>Studio Manifesto · 08</span>
            <span className="hidden sm:inline">Ahmedabad Spatial Philosophy</span>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-ink/12"
          />
        </StaggerItem>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Expressive Serif Statement */}
          <div className="lg:col-span-7">
            <StaggerItem step={1}>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-medium text-muted block mb-5 sm:mb-6">
                Core Principle
              </span>

              <StaggeredHeading
                as="h2"
                lines={[
                  { text: "We don't design" },
                  { text: 'for the moment.' },
                  { text: 'We design for', italic: true },
                  { text: 'the years that follow.' },
                ]}
                delay={0.15}
                staggerDelay={0.14}
                duration={0.9}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-serif font-light leading-[1.08] text-ink tracking-[-0.015em] mb-6 sm:mb-8"
              />

              <div className="pt-2 max-w-xl">
                <p className="text-base sm:text-lg text-ink/80 font-light leading-relaxed">
                  Enduring materials. Considered decisions. Interiors that grow with you.
                </p>
              </div>
            </StaggerItem>

            {/* Tenet Pillars Grid with Sequential Reveals & Micro-Interactions */}
            <StaggerItem step={2} className="mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-8 pt-6 sm:pt-8 border-t border-ink/12 text-xs text-ink">
              {tenets.map((tenet) => (
                <div
                  key={tenet.id}
                  className="group relative p-4 sm:p-4 sm:-m-2 bg-surface/65 sm:bg-transparent border border-ink/10 sm:border-transparent transition-all duration-400 hover:bg-surface/80 hover:border-ink/10"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-muted font-mono">
                      {tenet.num}
                    </span>
                    <span className="text-[9px] font-mono text-muted/60 opacity-0 group-hover:opacity-100 transition-opacity">
                      {tenet.id}/04
                    </span>
                  </div>
                  <span className="font-serif text-xl text-ink block font-light">
                    {tenet.title}
                  </span>
                  <p className="text-ink/75 font-light text-xs leading-relaxed pt-1.5">
                    {tenet.text}
                  </p>
                </div>
              ))}
            </StaggerItem>
          </div>

          {/* Right Column: Unobstructed Architectural Detail Photograph + Editorial Caption Below */}
          <StaggerItem step={3} className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-md space-y-3">
              <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden bg-stone-deep border border-ink/12 shadow-[0_24px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)] group">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={shouldReduceMotion ? undefined : { repeat: Infinity, duration: 9.5, ease: 'easeInOut' }}
                  className="w-full h-full relative"
                >
                  <img
                    src="/images/philosophy_architectural_detail_1791807531294.jpg"
                    alt="Architectural study of fluted limestone column and raw plaster joint in morning sunlight"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.currentTarget;
                      const fallback = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85';
                      if (target.src !== fallback) {
                        target.src = fallback;
                      }
                    }}
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-mono text-muted pt-1">
                <span>Plate 08 · Fluted Limestone</span>
                <span>Ahmedabadi Sunlight</span>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    </StaggerSection>
  );
};

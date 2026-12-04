import React, { useState } from 'react';
import { approachSteps } from '../data/materials';
import { Plus, Minus, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { StaggeredHeading } from './StaggeredHeading';
import { Magnetic } from './Magnetic';
import { StaggerSection, StaggerItem } from './StaggerSection';

interface PhaseMeta {
  duration: string;
  discipline: string;
  progressPercent: number;
}

const PHASE_METAS: Record<string, PhaseMeta> = {
  '01': {
    duration: '4–6 Weeks',
    discipline: 'Dialogue & Spatial Audit',
    progressPercent: 16,
  },
  '02': {
    duration: '8–12 Weeks',
    discipline: 'Physical Material Trays & Prototyping',
    progressPercent: 50,
  },
  '03': {
    duration: 'On-Site Delivery',
    discipline: 'Turnkey Architectural Supervision',
    progressPercent: 100,
  },
};

export const Approach: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('01');
  const shouldReduceMotion = useReducedMotion();

  const currentMeta = PHASE_METAS[activeStep] || PHASE_METAS['01'];

  const toggleStep = (num: string) => {
    setActiveStep(num);
  };

  return (
    <StaggerSection id="approach" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-canvas border-t border-ink/10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header Folio with Hairline Datum */}
        <StaggerItem step={0} className="relative pb-5 sm:pb-6 mb-8 sm:mb-10 md:mb-16">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.26em] text-muted">
            <span>07 — How We Work</span>
            <span className="hidden sm:inline">Architectural Methodology & Milestone Timeline</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-ink/12" />
        </StaggerItem>

        {/* Section Title with Staggered Lines */}
        <StaggerItem step={1} className="mb-8 sm:mb-14 md:mb-20">
          <StaggeredHeading
            as="h2"
            lines={[
              { text: 'Thoughtful by design.' },
              { text: 'Personal by nature.', italic: true },
            ]}
            delay={0.1}
            staggerDelay={0.16}
            duration={0.9}
            className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-ink tracking-[-0.01em]"
          />
        </StaggerItem>

        {/* Interactive Architectural Milestone Progress Connector Track */}
        <StaggerItem step={2} className="mb-10 sm:mb-16 md:mb-20 bg-surface border border-ink/12 p-5 sm:p-7 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 mb-5 pb-3 sm:pb-4 border-b border-ink/10 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-ink" />
              <span className="uppercase tracking-[0.22em] text-[10px] sm:text-[11px] font-mono text-muted">
                Methodology Timeline
              </span>
            </div>
            <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-[11px] font-mono text-muted">
              <span>ACTIVE PHASE: <strong className="text-ink">{activeStep} / 03</strong></span>
              <span aria-hidden="true">·</span>
              <span className="text-ink">{currentMeta.duration}</span>
            </div>
          </div>

          {/* Progress Connector Track */}
          <div className="relative py-3 sm:py-4">
            {/* Background Line */}
            <div className="absolute top-[28px] sm:top-[34px] left-10 right-10 h-[1px] bg-ink/15" />

            {/* Active Animated Connector Line */}
            <motion.div
              initial={false}
              animate={{ width: `calc(${currentMeta.progressPercent}% - 20px)` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[28px] sm:top-[34px] left-10 h-[1.5px] bg-ink max-w-[calc(100%-5rem)]"
            />

            {/* Milestone Nodes */}
            <div className="relative flex justify-between items-start px-1 sm:px-4 gap-2">
              {approachSteps.map((step) => {
                const isActive = activeStep === step.number;
                const isPassed = parseInt(activeStep, 10) > parseInt(step.number, 10);
                return (
                  <Magnetic key={step.number} strength={0.25} maxDisplacement={5}>
                    <button
                      type="button"
                      onClick={() => toggleStep(step.number)}
                      className="group flex flex-col items-center cursor-pointer focus:outline-none max-w-[96px] sm:max-w-none"
                    >
                      <motion.div
                        animate={{
                          scale: isActive ? 1.12 : 1,
                        }}
                        transition={{ duration: 0.35 }}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center text-xs font-mono transition-colors duration-300 ${
                          isActive || isPassed
                            ? 'bg-ink border-ink text-canvas'
                            : 'bg-surface border-muted text-muted'
                        }`}
                      >
                        {isPassed ? (
                          <Check className="w-3.5 h-3.5 text-canvas" />
                        ) : (
                          <span className={isActive ? 'text-canvas font-semibold' : 'text-muted'}>
                            {step.number}
                          </span>
                        )}
                      </motion.div>
                      <span className={`text-[10px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.18em] leading-snug font-sans mt-2.5 transition-colors text-center ${
                        isActive ? 'text-ink font-medium' : 'text-muted group-hover:text-ink'
                      }`}>
                        {step.title}
                      </span>
                    </button>
                  </Magnetic>
                );
              })}
            </div>
          </div>
        </StaggerItem>

        {/* 3 Editorial Columns with StaggerItem step 3 */}
        <StaggerItem step={3} className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 lg:gap-10 items-start">
          {approachSteps.map((step, index) => {
            const isActive = activeStep === step.number;
            const meta = PHASE_METAS[step.number];

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => toggleStep(step.number)}
                className={`group flex flex-col justify-between p-5 sm:p-7 md:p-8 transition-all duration-400 cursor-pointer border ${
                  isActive
                    ? 'bg-surface border-ink shadow-[0_16px_45px_rgba(0,0,0,0.07)] dark:shadow-[0_16px_45px_rgba(0,0,0,0.4)] -translate-y-1'
                    : 'bg-surface/55 border-ink/12 hover:border-ink/35 hover:bg-surface'
                }`}
              >
                <div>
                  {/* Monograph Plate Header */}
                  <div className="flex items-baseline justify-between mb-5 sm:mb-6 pb-3 sm:pb-4 border-b border-ink/10">
                    <span className={`font-serif text-3xl sm:text-4xl font-light transition-colors ${
                      isActive ? 'text-ink' : 'text-muted group-hover:text-ink'
                    }`}>
                      {step.number}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] uppercase tracking-[0.2em] font-mono transition-colors ${
                        isActive ? 'text-ink font-medium' : 'text-muted group-hover:text-ink'
                      }`}>
                        {meta.duration}
                      </span>
                      <span className="p-1 text-muted group-hover:text-ink">
                        {isActive ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.22em] text-muted block mb-2 font-mono">
                    {step.phaseLabel}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-serif font-light text-ink mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-ink/80 font-light leading-relaxed mb-6">
                    &ldquo;{step.summary}&rdquo;
                  </p>

                  <div className="text-[11px] text-muted pb-4 font-mono border-b border-ink/10">
                    <span className="text-ink font-medium uppercase tracking-wider">Milestone:</span>{' '}
                    {step.keyMilestone}
                  </div>

                  {/* Expandable Phase Discipline Details */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden pt-4 space-y-4"
                      >
                        <p className="text-xs sm:text-sm text-ink/75 font-light leading-relaxed">
                          {step.details}
                        </p>

                        <div className="pt-2">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-ink">
                              Deliverables & Rigour
                            </span>
                            <span className="text-[9px] font-mono text-muted">04 Documents</span>
                          </div>
                          <ul className="space-y-2 text-xs text-ink/80">
                            {step.deliverables.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="text-[10px] font-mono text-muted pt-0.5">0{idx + 1}</span>
                                <span className="leading-snug">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-ink/10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-mono text-muted">
                  <span>{isActive ? 'Active Phase' : 'Select Phase'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform ${
                    isActive ? 'translate-x-1 text-ink' : 'group-hover:translate-x-0.5'
                  }`} />
                </div>
              </motion.div>
            );
          })}
        </StaggerItem>

        {/* Architectural Methodology Vignette Container with StaggerItem step 4 */}
        <StaggerItem step={4} className="mt-12 sm:mt-20 md:mt-24 pt-8 sm:pt-12 border-t border-ink/12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center bg-stone/45 p-5 sm:p-8 md:p-10 border border-ink/10">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-deep border border-ink/12 group">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={shouldReduceMotion ? undefined : { repeat: Infinity, duration: 9, ease: 'easeInOut' }}
                  className="w-full h-full relative"
                >
                  <img
                    src="/images/detail_courtyard_light_1791808661946.jpg"
                    alt="Courtyard light study and pivot door threshold"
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
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-mono text-muted">
                <span>Execution Study · Solar Aperture</span>
                <span>Spec. 07</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.24em] font-mono text-muted">
                Methodological Standard · Physical Calibration
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif text-ink font-light">
                Every threshold is tested in physical reality.
              </h4>
              <p className="text-sm text-ink/80 font-light leading-relaxed">
                Before final installation, our team conducts on-site mockups of critical apertures, ensuring sunlight casts the intended shadow geometry across your chosen stone and timber surfaces.
              </p>
              <div className="pt-3 border-t border-ink/10 text-[11px] font-mono text-muted flex flex-wrap items-center justify-between gap-3">
                <span className="text-ink">Tolerance Specification: ±1.5mm</span>
                <span>Site Supervision: Principal Directed</span>
                <span>23°01&apos;N · Ahmedabad</span>
              </div>
            </div>
          </div>
        </StaggerItem>
      </div>
    </StaggerSection>
  );
};

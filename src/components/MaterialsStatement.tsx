import React, { useState, useRef } from 'react';
import { materialsData } from '../data/materials';
import { MaterialDetail } from '../types';
import { Sun, Compass, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { StaggeredHeading } from './StaggeredHeading';
import { Magnetic } from './Magnetic';
import { StaggerSection, StaggerItem } from './StaggerSection';

interface SensoryMetric {
  label: string;
  value: number; // percentage 0-100
  note: string;
}

const MATERIAL_SENSORY_METRICS: Record<string, SensoryMetric[]> = {
  'travertine': [
    { label: 'Surface Porosity', value: 78, note: 'Micro-cavities retain natural raking shadows' },
    { label: 'Thermal Mass', value: 85, note: 'Slow heat dissipation, naturally cool touch' },
    { label: '25-Year Patina Affinity', value: 92, note: 'Evolves deeper amber veins over decades' },
  ],
  'lime-plaster': [
    { label: 'Vapor Permeability', value: 92, note: 'Breathable lime cycle regulates interior humidity' },
    { label: 'Specular Light Diffusion', value: 88, note: 'Silky velvet chalk grain eliminates harsh glare' },
    { label: 'Artisan Stroke Memory', value: 95, note: 'Hand-troweled rhythmic movement visible at raking angles' },
  ],
  'belgian-linen': [
    { label: 'Acoustic Absorption', value: 82, note: 'Dampens high-frequency flutter echoes (NRC 0.45)' },
    { label: 'Tactile Warmth', value: 86, note: 'Raw slub flax texture softens stone boundaries' },
    { label: 'Solar Grazing Translucency', value: 74, note: 'Filters daylight into a soft luminous scrim' },
  ],
  'white-oak': [
    { label: 'Grain Rigidity', value: 76, note: 'Wire-brushed cathedral heartwood with matte wax' },
    { label: 'Thermal Comfort', value: 90, note: 'Warm ambient tactile response beneath bare feet' },
    { label: 'Tannin Maturation', value: 84, note: 'Gentle golden honey patina under natural UV exposure' },
  ],
  'cast-bronze': [
    { label: 'Mass & Density', value: 98, note: 'Heavy cold-cast alloy with substantial hand-feel' },
    { label: 'Patina Oxidation', value: 94, note: 'Living unsealed finish darkens and highlights with touch' },
    { label: 'Specular Sheen', value: 48, note: 'Soft brushed satin luster reflecting warm 2400K points' },
  ],
};

export const MaterialsStatement: React.FC = () => {
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialDetail>(materialsData[0]);
  const [lightPhase, setLightPhase] = useState<'dawn' | 'noon' | 'dusk'>('dawn');
  const sectionRef = useRef<HTMLElement>(null);
  const heroImageContainerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll tracking for micro-parallax
  const { scrollYProgress } = useScroll({
    target: heroImageContainerRef,
    offset: ['start end', 'end start'],
  });

  // Micro-parallax transformations: macro background image moves down, quote block floats gently upward
  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0px', '0px'] : ['-24px', '24px']
  );

  const quoteParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0px', '0px'] : ['16px', '-16px']
  );

  const lightPhaseDetails = {
    dawn: {
      name: 'Dawn · Raking Sunlight',
      azimuthDeg: 72,
      altitude: '14° ALT',
      azimuth: '072° AZI (ENE)',
      temp: '2700K Solar Ingress',
      lux: '340 Lux Grazing',
      desc: 'Low horizontal solar rays carve tactile shadows across rough travertine cavities and wire-brushed oak grain.',
      filter: 'brightness(98%) contrast(108%) sepia(12%) hue-rotate(-8deg)',
      overlayTint: 'from-[#292722]/90 via-[#402C1B]/40 to-transparent',
    },
    noon: {
      name: 'Zenith · Soft Diffused Daylight',
      azimuthDeg: 180,
      altitude: '68° ALT',
      azimuth: '180° AZI (MERIDIAN)',
      temp: '5400K Diffused Skylight',
      lux: '980 Lux Ambient',
      desc: 'Ambient high daylight reflects evenly across lime plaster, revealing silky chalk micro-texture and matte honesty.',
      filter: 'brightness(102%) contrast(100%) saturate(95%)',
      overlayTint: 'from-[#292722]/85 via-[#292722]/35 to-transparent',
    },
    dusk: {
      name: 'Dusk · Incandescent Grazing',
      azimuthDeg: 278,
      altitude: '08° ALT',
      azimuth: '278° AZI (WSW)',
      temp: '2200K Incandescent Grazing',
      lux: '160 Lux Low Grazing',
      desc: 'Warm 2200K architectural point-sources ignite deep bronze highlights and amber undertones within aged wood.',
      filter: 'brightness(90%) contrast(115%) sepia(26%) hue-rotate(6deg)',
      overlayTint: 'from-[#1E1B18]/92 via-[#3D2517]/55 to-transparent',
    },
  };

  const currentPhase = lightPhaseDetails[lightPhase];
  const activeMetrics = MATERIAL_SENSORY_METRICS[selectedMaterial.id] || MATERIAL_SENSORY_METRICS['travertine'];

  return (
    <StaggerSection
      id="materials"
      className="py-16 sm:py-24 md:py-32 lg:py-36 bg-stone/55 border-t border-ink/10 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Section Header Folio */}
        <StaggerItem step={0} className="relative pb-4 sm:pb-6 mb-7 sm:mb-10 md:mb-12">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-muted">
            <span>05 — Material Study · Geology &amp; Provenance</span>
            <span className="hidden sm:inline">Tactile Palette Archive &amp; Solar Ingress Simulation</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-ink/12" />
        </StaggerItem>

        {/* Full-width Immersive Photography Frame with Editorial Overlay & Micro-Parallax */}
        <StaggerItem step={1}>
        <div
          ref={heroImageContainerRef}
          className="relative min-h-[380px] sm:min-h-0 aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/10] w-full overflow-hidden bg-[#1A1815] border border-ink/12 shadow-[0_28px_70px_rgba(0,0,0,0.14)] mb-10 sm:mb-14 md:mb-16 select-none"
        >
          {/* Parallax Macro Background Image with Smooth Daylight Filter Transitions */}
          <motion.img
            src="/images/materials_tactile_macro_1791807470321.jpg"
            alt="Tactile macro architectural study of raw travertine, Belgian linen, wire-brushed oak, and lime plaster with natural raking light"
            style={{
              y: imageParallaxY,
              scale: 1.12,
              filter: currentPhase.filter,
            }}
            className="w-full h-full object-cover opacity-85 will-change-transform transition-[filter] duration-1000 ease-out"
            onError={(e) => {
              const target = e.currentTarget;
              const fallback = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85';
              if (target.src !== fallback) {
                target.src = fallback;
              }
            }}
            referrerPolicy="no-referrer"
          />

          {/* Dynamic Light Phase Tint Layer */}
          <div
            className={`absolute inset-0 bg-gradient-to-t ${currentPhase.overlayTint} transition-all duration-1000`}
          />

          {/* Measured Editorial Contrast Scrim with Micro-Parallax Floating Quote */}
          <motion.div
            style={{ y: quoteParallaxY }}
            className="absolute inset-0 flex flex-col justify-end p-5 sm:p-10 md:p-16 pointer-events-none"
          >
            <div className="max-w-3xl">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] sm:tracking-[0.28em] font-medium text-[#EAE4DA] block mb-2 sm:mb-3">
                Materiality &amp; Patina
              </span>
              <StaggeredHeading
                as="h2"
                lines={[
                  { text: 'Material has a memory.' },
                  { text: 'Light gives it life.', italic: true, className: 'text-[#EAE4DA]' },
                ]}
                delay={0.15}
                staggerDelay={0.16}
                duration={0.9}
                className="text-2xl sm:text-5xl md:text-6xl font-serif font-light text-[#F6F3ED] leading-[1.08] tracking-[-0.01em] mb-2.5 sm:mb-6"
              />
              <p className="text-xs sm:text-base md:text-lg text-[#F6F3ED]/85 font-light leading-relaxed max-w-2xl">
                We gravitate toward materials that celebrate the passage of time rather than resist it.
                <span className="hidden sm:inline"> Unsealed stones that absorb stories, timbers that darken with age, and hand-worked plasters that reveal the artisan’s rhythmic stroke.</span>
              </p>
            </div>
          </motion.div>

          {/* Interactive Daylight Simulator & Solar Azimuth Telemetry Controls */}
          <div className="absolute top-3 left-3 right-3 sm:left-auto sm:top-6 sm:right-6 bg-[#181613]/75 backdrop-blur-md border border-white/15 px-2.5 py-1.5 sm:p-3 text-white flex items-center justify-between sm:justify-start gap-2 sm:gap-3 z-10">
            <div className="flex items-center gap-2 sm:gap-2.5 sm:border-r border-white/15 sm:pr-3 text-[10px] tracking-[0.18em] sm:tracking-[0.2em] font-mono text-[#EAE4DA]">
              {/* Animated Rotating Azimuth Needle Dial */}
              <div className="relative w-4 h-4 rounded-full border border-white/35 flex items-center justify-center shrink-0">
                <motion.div
                  animate={{ rotate: currentPhase.azimuthDeg }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="w-[1px] h-3 bg-amber-200 origin-center"
                />
              </div>
              <div className="flex flex-col text-[9px] leading-tight">
                <span className="font-semibold text-white/95">{currentPhase.altitude}</span>
                <span className="text-[#EAE4DA]/70 hidden sm:inline">{currentPhase.temp}</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {(['dawn', 'noon', 'dusk'] as const).map((phase) => {
                const isActive = lightPhase === phase;
                return (
                  <Magnetic key={phase} strength={0.25} maxDisplacement={4}>
                    <button
                      type="button"
                      onClick={() => setLightPhase(phase)}
                      className={`px-2.5 sm:px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] font-mono transition-all duration-300 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#F6F3ED] text-[#181613] font-semibold'
                          : 'text-[#EAE4DA]/75 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {phase.toUpperCase()}
                    </button>
                  </Magnetic>
                );
              })}
            </div>
          </div>
        </div>
        </StaggerItem>

        {/* Tactile Material Lab & Provenance Inspector */}
        <StaggerItem step={2} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pt-2 sm:pt-4 items-start">
          {/* Left Column: Specimen Selection with Magnetic Touch */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs uppercase tracking-[0.24em] font-medium text-muted">
                The Tactile Palette
              </span>
              <span className="h-[1px] w-6 bg-ink/20" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-light text-ink mb-3 sm:mb-4">
              Honest substances, unadorned.
            </h3>
            <p className="text-sm text-ink/75 font-light leading-relaxed mb-5 sm:mb-6">
              Every interior is anchored by an uncompromising dialogue between mineral, fiber, and botanical matter. Select an element to inspect its architectural provenance and sensory profile.
            </p>

            {/* Mobile/Tablet Horizontal Specimen Tabs (avoids vertical congestion) */}
            <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
              {materialsData.map((mat) => {
                const isActive = selectedMaterial.id === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setSelectedMaterial(mat)}
                    className={`shrink-0 px-3.5 py-2.5 border text-[11px] uppercase tracking-[0.15em] font-mono transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-ink text-canvas border-ink font-medium'
                        : 'bg-surface/75 text-muted border-ink/15 hover:text-ink'
                    }`}
                  >
                    {mat.name}
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical Material Selector List */}
            <div className="hidden lg:block space-y-2">
              {materialsData.map((mat) => {
                const isActive = selectedMaterial.id === mat.id;
                return (
                  <Magnetic key={mat.id} strength={0.2} maxDisplacement={4} className="w-full">
                    <button
                      type="button"
                      onClick={() => setSelectedMaterial(mat)}
                      className={`w-full text-left py-3.5 px-4 border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'border-ink bg-surface text-ink shadow-[0_6px_20px_rgba(0,0,0,0.08)] font-medium translate-x-1'
                          : 'border-ink/12 bg-transparent text-muted hover:text-ink hover:border-ink/30 hover:bg-surface/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-ink' : 'bg-transparent border border-muted'
                          }`}
                        />
                        <span className="text-xs uppercase tracking-[0.16em]">{mat.name}</span>
                      </div>
                      <span className="text-[10px] text-muted tracking-wider uppercase font-mono">
                        {isActive ? 'Active' : 'Inspect ↗'}
                      </span>
                    </button>
                  </Magnetic>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Specimen Specification Sheet with AnimatePresence */}
          <div className="lg:col-span-8 bg-surface p-5 sm:p-8 md:p-10 border border-ink/12 shadow-[0_8px_36px_rgba(0,0,0,0.06)] sm:min-h-[420px] relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMaterial.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5 sm:space-y-6"
              >
                {/* Specimen Header & Unboxed Geological Provenance */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 sm:pb-6 border-b border-ink/10">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] font-mono text-muted block mb-1">
                      Specimen No. {materialsData.findIndex((m) => m.id === selectedMaterial.id) + 1} / 05
                    </span>
                    <h4 className="text-2xl sm:text-3xl md:text-4xl font-serif text-ink">
                      {selectedMaterial.name}
                    </h4>
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-muted">
                    Provenance · <span className="text-ink font-medium">{selectedMaterial.origin}</span>
                  </div>
                </div>

                {/* Prose Summary */}
                <div className="py-1 sm:py-2">
                  <p className="text-sm sm:text-base text-ink/85 font-light leading-relaxed">
                    {selectedMaterial.description}
                  </p>
                </div>

                {/* Animated Tactile Sensory Metrics */}
                <div className="pt-1 pb-2 sm:pt-2 sm:pb-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] font-mono text-muted block mb-3.5 sm:mb-4">
                    Tactile Sensory Calibration
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                    {activeMetrics.map((metric) => (
                      <div key={metric.label} className="space-y-1.5 sm:space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-ink font-medium">{metric.label}</span>
                          <span className="font-mono text-muted text-[11px]">{metric.value}%</span>
                        </div>
                        {/* Hairline Meter Bar */}
                        <div className="w-full h-[2px] bg-stone overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${metric.value}%` }}
                            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-ink"
                          />
                        </div>
                        <p className="text-[11px] text-muted leading-snug pt-0.5">
                          {metric.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architectural Rigour Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-ink/10 text-xs">
                  <div>
                    <span className="uppercase tracking-[0.2em] text-muted block mb-1 font-mono text-[10px]">
                      Tactile Quality
                    </span>
                    <p className="text-ink/85 font-light leading-relaxed">
                      {selectedMaterial.tactileQuality}
                    </p>
                  </div>

                  <div>
                    <span className="uppercase tracking-[0.2em] text-muted block mb-1 font-mono text-[10px]">
                      Studio Application
                    </span>
                    <p className="text-ink/85 font-light leading-relaxed">
                      {selectedMaterial.application}
                    </p>
                  </div>

                  {selectedMaterial.lrv && (
                    <div>
                      <span className="uppercase tracking-[0.2em] text-muted block mb-1 font-mono text-[10px]">
                        Light Reflectance Value (LRV)
                      </span>
                      <p className="text-ink/85 font-light leading-relaxed font-mono">
                        {selectedMaterial.lrv}
                      </p>
                    </div>
                  )}

                  {selectedMaterial.patinaProfile && (
                    <div>
                      <span className="uppercase tracking-[0.2em] text-muted block mb-1 font-mono text-[10px]">
                        25-Year Patina Profile
                      </span>
                      <p className="text-ink/85 font-light leading-relaxed">
                        {selectedMaterial.patinaProfile}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </StaggerItem>
      </div>
    </StaggerSection>
  );
};

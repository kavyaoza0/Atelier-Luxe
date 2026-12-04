import React, { useState } from 'react';
import { servicesData } from '../data/services';
import { ServiceCard } from './ServiceCard';
import { StaggeredHeading } from './StaggeredHeading';
import { Compass, Layers, Hammer } from 'lucide-react';
import { ServiceDisciplineId } from '../types';
import { StaggerSection, StaggerItem } from './StaggerSection';

export const Services: React.FC = () => {
  const [expandedId, setExpandedId] = useState<ServiceDisciplineId | null>('architecture');
  const [inViewSection, setInViewSection] = useState(false);

  const toggleExpand = (id: ServiceDisciplineId) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getDisciplineIconMeta = (id: ServiceDisciplineId) => {
    switch (id) {
      case 'architecture':
        return { tag: 'Spatial Massing', icon: Compass };
      case 'interiors':
        return { tag: 'Atmosphere & Flow', icon: Layers };
      case 'millwork':
        return { tag: 'Precision Joinery', icon: Hammer };
    }
  };

  return (
    <StaggerSection
      id="services"
      className="py-16 sm:py-24 md:py-32 lg:py-36 bg-canvas border-t border-ink/10 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Section Header Folio with StaggerItem step 0 */}
        <StaggerItem
          step={0}
          className="flex items-center justify-between pb-4 sm:pb-6 mb-8 sm:mb-14 md:mb-16 border-b border-ink/10 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-muted"
        >
          <span>06 — Disciplines &amp; Practice</span>
          <span className="hidden sm:inline">Architectural Services · Precision Tolerances</span>
        </StaggerItem>

        {/* Section Title & Description with StaggerItem step 1 */}
        <StaggerItem
          step={1}
          className="mb-10 sm:mb-16 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8"
        >
          <div className="max-w-3xl">
            <StaggeredHeading
              as="h2"
              lines={[
                { text: 'Disciplines shaped by light,' },
                { text: 'materiality, and precision.', italic: true },
              ]}
              delay={0.1}
              staggerDelay={0.16}
              duration={0.9}
              className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-ink tracking-[-0.01em]"
            />
          </div>

          <p className="text-sm sm:text-base text-ink/75 max-w-md font-light leading-relaxed">
            We do not separate architecture from the touch of a door handle. Every project is conceived as an indivisible continuum from topography to bespoke joinery.
          </p>
        </StaggerItem>

        {/* 3 Editorial Discipline Cards with StaggerItem step 2 */}
        <StaggerItem step={2}>
          <div
            onMouseEnter={() => setInViewSection(true)}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 lg:gap-10 pt-2 sm:pt-4 [perspective:1200px]"
          >
            {servicesData.map((discipline, index) => {
              const isExpanded = expandedId === discipline.id;
              const meta = getDisciplineIconMeta(discipline.id);

              return (
                <ServiceCard
                  key={discipline.id}
                  discipline={discipline}
                  index={index}
                  inViewSection={inViewSection || true}
                  isExpanded={isExpanded}
                  onToggleExpand={() => toggleExpand(discipline.id)}
                  meta={meta}
                />
              );
            })}
          </div>
        </StaggerItem>

        {/* Monograph Craft Continuum Banner with StaggerItem step 3 */}
        <StaggerItem
          step={3}
          className="mt-12 sm:mt-18 md:mt-24 pt-8 sm:pt-12 border-t border-ink/12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[10px] uppercase tracking-[0.24em] font-mono text-muted">
                Continuum of Execution
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif text-ink font-light leading-snug">
                From monolithic exterior massing to the tactile resistance of a patinated bronze pivot handle.
              </h4>
              <p className="text-xs sm:text-sm text-ink/75 font-light leading-relaxed max-w-2xl">
                By maintaining architectural design, interior architecture, and bespoke millwork under one unified direction, we eliminate compromises between exterior facades and interior cabinetry tolerances.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-5 pt-2 text-xs font-mono text-muted">
              <div className="pb-3.5 sm:pb-4 border-b border-ink/10">
                <span className="text-ink font-medium block tracking-[0.14em] mb-0.5">DIURNAL SOLAR MODELING</span>
                <span>365-day light simulations</span>
              </div>
              <div className="pb-3.5 sm:pb-4 border-b border-ink/10">
                <span className="text-ink font-medium block tracking-[0.14em] mb-0.5">ZERO SYNTHETIC STAINS</span>
                <span>Tannin & natural beeswax patinas</span>
              </div>
              <div>
                <span className="text-ink font-medium block tracking-[0.14em] mb-0.5">SHADOW GAP DISCIPLINE</span>
                <span>Concealed reveals & clean junctions</span>
              </div>
            </div>
          </div>
        </StaggerItem>
      </div>
    </StaggerSection>
  );
};

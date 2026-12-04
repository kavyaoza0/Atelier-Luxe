import React, { useState, useRef, useEffect } from 'react';
import { VolumeX, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAmbientAudio, SOUNDSCAPE_PRESETS, SoundscapePreset } from '../context/AmbientAudioContext';

interface AmbientAudioToggleProps {
  variant?: 'navbar' | 'mobile';
  className?: string;
}

export const AmbientAudioToggle: React.FC<AmbientAudioToggleProps> = ({
  variant = 'navbar',
  className = '',
}) => {
  const {
    isPlaying,
    isMuted,
    volume,
    activePreset,
    currentPresetConfig,
    toggleAudio,
    setVolume,
    setPreset,
  } = useAmbientAudio();

  const [isFlyoutOpen, setIsFlyoutOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFlyoutOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (variant === 'mobile') {
    return (
      <div className={`p-4 bg-stone/55 border border-ink/12 space-y-3.5 ${className}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex items-center justify-center w-8 h-8 border border-ink/15 bg-canvas shrink-0">
              {isPlaying && !isMuted ? (
                <div className="flex items-end gap-[2px] h-3">
                  <span className="w-[1.5px] bg-ink animate-[pulse_1.2s_ease-in-out_infinite] h-2" />
                  <span className="w-[1.5px] bg-ink animate-[pulse_0.9s_ease-in-out_infinite_0.2s] h-3" />
                  <span className="w-[1.5px] bg-ink animate-[pulse_1.4s_ease-in-out_infinite_0.4s] h-1.5" />
                </div>
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-muted" />
              )}
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.2em] font-mono text-ink truncate">
                Spatial Soundscape
              </span>
              <span className="block text-[10px] text-muted font-light truncate">
                {isPlaying ? `${currentPresetConfig.name} · ${currentPresetConfig.reverbSpec}` : 'Procedural architectural room tone'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleAudio}
            className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] font-mono transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
              isPlaying
                ? 'bg-ink text-canvas border-ink'
                : 'bg-canvas text-ink border-ink/25 hover:border-ink'
            }`}
          >
            {isPlaying ? 'Sound · On' : 'Enable'}
          </button>
        </div>

        {isPlaying && (
          <div className="space-y-3 pt-3 border-t border-ink/10">
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(SOUNDSCAPE_PRESETS) as SoundscapePreset[]).map((key) => {
                const config = SOUNDSCAPE_PRESETS[key];
                const isActive = activePreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPreset(key)}
                    className={`py-2 px-2 text-center text-[10px] uppercase tracking-[0.14em] font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-ink text-canvas border-ink'
                        : 'bg-canvas/80 text-ink-soft border-ink/12 hover:border-ink/40'
                    }`}
                  >
                    {config.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted w-14 shrink-0">
                Vol {Math.round(volume * 100)}%
              </span>
              <input
                type="range"
                min="0.05"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-ink cursor-pointer h-[2px] bg-ink/20 rounded-none touch-pan-x"
                aria-label="Soundscape volume slider"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative shrink-0 ${className}`}>
      <div className="flex items-center">
        <button
          type="button"
          onClick={toggleAudio}
          className={`group flex items-center gap-2 px-3 py-2 border transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
            isPlaying
              ? 'bg-ink text-canvas border-ink'
              : 'bg-transparent hover:bg-stone/60 text-ink border-ink/20 hover:border-ink/50'
          }`}
          title={isPlaying ? `Active: ${currentPresetConfig.name} (Click to pause)` : 'Enable subtle architectural soundscape'}
          aria-label={isPlaying ? 'Disable ambient soundscape' : 'Enable ambient soundscape'}
        >
          {isPlaying && !isMuted ? (
            <div className="flex items-end gap-[2px] h-3 w-3.5">
              <span className="w-[1.5px] bg-canvas animate-[pulse_1.1s_ease-in-out_infinite] h-2" />
              <span className="w-[1.5px] bg-canvas animate-[pulse_0.8s_ease-in-out_infinite_0.2s] h-3" />
              <span className="w-[1.5px] bg-canvas animate-[pulse_1.3s_ease-in-out_infinite_0.4s] h-1.5" />
            </div>
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-muted group-hover:text-ink transition-colors" />
          )}

          <span className="text-[10px] uppercase tracking-[0.18em] font-mono font-medium">
            {isPlaying ? 'Sound · On' : 'Sound'}
          </span>
        </button>

        {isPlaying && (
          <button
            type="button"
            onClick={() => setIsFlyoutOpen(!isFlyoutOpen)}
            className="h-[34px] px-2 bg-ink text-canvas border-y border-r border-ink hover:bg-ink-soft transition-colors cursor-pointer border-l border-canvas/20"
            title="Configure soundscape profile and volume"
            aria-label="Soundscape settings"
          >
            <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isFlyoutOpen ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isFlyoutOpen && isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full right-0 mt-2.5 w-76 bg-surface border border-ink/18 p-5 shadow-[0_24px_56px_rgba(0,0,0,0.22)] text-ink z-50"
          >
            <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-ink/10 text-[10px] uppercase tracking-[0.2em] font-mono text-muted">
              <span className="text-ink font-medium">Room Acoustics</span>
              <span>432 Hz</span>
            </div>

            <div className="space-y-1.5 mb-4">
              {(Object.keys(SOUNDSCAPE_PRESETS) as SoundscapePreset[]).map((key) => {
                const config = SOUNDSCAPE_PRESETS[key];
                const isActive = activePreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPreset(key)}
                    className={`w-full p-2.5 text-left border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-ink border-ink text-canvas'
                        : 'bg-stone/35 border-ink/10 hover:border-ink/35 text-ink'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[10px] font-mono uppercase tracking-[0.16em] font-medium">
                        {config.name}
                      </span>
                      <span className={`text-[9px] font-mono ${isActive ? 'text-canvas/80' : 'text-muted'}`}>
                        {isActive ? 'Active' : 'Select'}
                      </span>
                    </div>
                    <span className={`text-[11px] font-light block ${isActive ? 'text-canvas/75' : 'text-muted'}`}>
                      {config.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-3 border-t border-ink/10">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-mono text-muted">
                <span>Level</span>
                <span className="text-ink font-medium">{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-ink cursor-pointer h-[2px] bg-ink/20 rounded-none touch-pan-x"
                aria-label="Volume slider"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-ink/10 text-[10px] font-mono text-muted flex items-center justify-between">
              <span className="truncate pr-2">{currentPresetConfig.reverbSpec}</span>
              <button
                type="button"
                onClick={toggleAudio}
                className="text-ink hover:text-muted transition-colors underline underline-offset-4 cursor-pointer shrink-0"
              >
                Mute
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

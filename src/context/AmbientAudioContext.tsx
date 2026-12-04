import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';

export type SoundscapePreset = 'courtyard' | 'limestone' | 'timber';

export interface SoundscapePresetConfig {
  id: SoundscapePreset;
  name: string;
  subtitle: string;
  frequencies: [number, number]; // [sub, fundamental]
  overtoneFreq: number;
  filterFreq: number;
  noiseBandpass: number;
  reverbSpec: string;
}

export const SOUNDSCAPE_PRESETS: Record<SoundscapePreset, SoundscapePresetConfig> = {
  courtyard: {
    id: 'courtyard',
    name: 'Courtyard Atrium',
    subtitle: 'Morning Solar Ingress & Diffuse Air',
    frequencies: [55, 110],
    overtoneFreq: 432,
    filterFreq: 120,
    noiseBandpass: 460,
    reverbSpec: 'RT60 0.35s · Travertine Dampened',
  },
  limestone: {
    id: 'limestone',
    name: 'Limestone Sanctuary',
    subtitle: 'Deep Monolithic Stone Resonance',
    frequencies: [48, 96],
    overtoneFreq: 384,
    filterFreq: 95,
    noiseBandpass: 320,
    reverbSpec: 'RT60 0.58s · Vaulted Mass',
  },
  timber: {
    id: 'timber',
    name: 'Timber Pavilion',
    subtitle: 'Warm Smoked Walnut & Gentle Air',
    frequencies: [65, 130],
    overtoneFreq: 528,
    filterFreq: 150,
    noiseBandpass: 540,
    reverbSpec: 'RT60 0.38s · Solid Walnut Diffraction',
  },
};

interface AmbientAudioContextType {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  activePreset: SoundscapePreset;
  currentPresetConfig: SoundscapePresetConfig;
  toggleAudio: () => void;
  setVolume: (volume: number) => void;
  setPreset: (preset: SoundscapePreset) => void;
  toggleMute: () => void;
}

const AmbientAudioContext = createContext<AmbientAudioContextType | undefined>(undefined);

export const AmbientAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.4);
  const [activePreset, setActivePresetState] = useState<SoundscapePreset>('courtyard');

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const subOscRef = useRef<OscillatorNode | null>(null);
  const fundOscRef = useRef<OscillatorNode | null>(null);
  const overtoneOscRef = useRef<OscillatorNode | null>(null);
  const noiseSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const noiseFilterRef = useRef<BiquadFilterNode | null>(null);
  const lfoOscRef = useRef<OscillatorNode | null>(null);

  // Initialize or resume AudioContext
  const getOrCreateContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtxClass();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  // Generate continuous procedural pink/brown acoustic air noise buffer
  const createAcousticAirBuffer = useCallback((ctx: AudioContext): AudioBuffer => {
    const bufferSize = ctx.sampleRate * 4; // 4 seconds looping buffer
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // 1-pole filter to convert white noise into gentle atmospheric pink/brown air
      lastOut = (lastOut + 0.025 * white) / 1.025;
      data[i] = lastOut * 0.12;
    }
    return buffer;
  }, []);

  // Build and start procedural audio synth graph
  const startSoundscape = useCallback((presetKey: SoundscapePreset) => {
    const ctx = getOrCreateContext();
    const preset = SOUNDSCAPE_PRESETS[presetKey];

    // Master Gain
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(isMuted ? 0.0001 : volume * 0.28, ctx.currentTime + 2.2);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // 1. Sub Bass Oscillator (Harmonic Floor)
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(preset.frequencies[0], ctx.currentTime);

    const subFilter = ctx.createBiquadFilter();
    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(preset.filterFreq, ctx.currentTime);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.35, ctx.currentTime);

    subOsc.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(masterGain);
    subOsc.start();
    subOscRef.current = subOsc;

    // 2. Fundamental Warm Drone
    const fundOsc = ctx.createOscillator();
    fundOsc.type = 'sine';
    fundOsc.frequency.setValueAtTime(preset.frequencies[1], ctx.currentTime);

    const fundGain = ctx.createGain();
    fundGain.gain.setValueAtTime(0.18, ctx.currentTime);

    fundOsc.connect(fundGain);
    fundGain.connect(masterGain);
    fundOsc.start();
    fundOscRef.current = fundOsc;

    // 3. Ethereal High-Order Overtone (432Hz harmonic acoustic resonance)
    const overtoneOsc = ctx.createOscillator();
    overtoneOsc.type = 'sine';
    overtoneOsc.frequency.setValueAtTime(preset.overtoneFreq, ctx.currentTime);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.016, ctx.currentTime);

    // LFO to gently modulate overtone breathing
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // ~12-second gentle cycle
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(0.008, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(overtoneGain.gain);
    lfo.start();
    lfoOscRef.current = lfo;

    overtoneOsc.connect(overtoneGain);
    overtoneGain.connect(masterGain);
    overtoneOsc.start();
    overtoneOscRef.current = overtoneOsc;

    // 4. Acoustic Diffuse Air (Courtyard Room Volume)
    const airBuffer = createAcousticAirBuffer(ctx);
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = airBuffer;
    noiseSource.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.Q.setValueAtTime(3.2, ctx.currentTime);
    noiseFilter.frequency.setValueAtTime(preset.noiseBandpass, ctx.currentTime);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.08, ctx.currentTime);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start();

    noiseSourceRef.current = noiseSource;
    noiseFilterRef.current = noiseFilter;

    setIsPlaying(true);
  }, [getOrCreateContext, isMuted, volume, createAcousticAirBuffer]);

  // Smoothly fade out and stop audio
  const stopSoundscape = useCallback(() => {
    if (!masterGainRef.current || !audioCtxRef.current) {
      setIsPlaying(false);
      return;
    }

    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;

    // Soft architectural fade out
    masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

    setTimeout(() => {
      try {
        subOscRef.current?.stop();
        fundOscRef.current?.stop();
        overtoneOscRef.current?.stop();
        lfoOscRef.current?.stop();
        noiseSourceRef.current?.stop();

        subOscRef.current?.disconnect();
        fundOscRef.current?.disconnect();
        overtoneOscRef.current?.disconnect();
        lfoOscRef.current?.disconnect();
        noiseSourceRef.current?.disconnect();
        noiseFilterRef.current?.disconnect();
        masterGain.disconnect();
      } catch {
        // Safe cleanup
      }
      setIsPlaying(false);
    }, 1250);
  }, []);

  // Toggle audio playback
  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopSoundscape();
    } else {
      startSoundscape(activePreset);
    }
  }, [isPlaying, stopSoundscape, startSoundscape, activePreset]);

  // Adjust volume with soft ramp
  const setVolume = useCallback((newVol: number) => {
    setVolumeState(newVol);
    if (masterGainRef.current && audioCtxRef.current && isPlaying && !isMuted) {
      masterGainRef.current.gain.setTargetAtTime(newVol * 0.28, audioCtxRef.current.currentTime, 0.15);
    }
  }, [isPlaying, isMuted]);

  // Toggle mute
  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (masterGainRef.current && audioCtxRef.current && isPlaying) {
        const targetVal = next ? 0.0001 : volume * 0.28;
        masterGainRef.current.gain.setTargetAtTime(targetVal, audioCtxRef.current.currentTime, 0.2);
      }
      return next;
    });
  }, [isPlaying, volume]);

  // Switch soundscape preset with smooth acoustic transition
  const setPreset = useCallback((presetKey: SoundscapePreset) => {
    setActivePresetState(presetKey);
    const preset = SOUNDSCAPE_PRESETS[presetKey];

    if (isPlaying && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const t = ctx.currentTime;

      // Glide sub oscillator frequency
      if (subOscRef.current) {
        subOscRef.current.frequency.setTargetAtTime(preset.frequencies[0], t, 0.7);
      }
      // Glide fundamental frequency
      if (fundOscRef.current) {
        fundOscRef.current.frequency.setTargetAtTime(preset.frequencies[1], t, 0.7);
      }
      // Glide overtone frequency
      if (overtoneOscRef.current) {
        overtoneOscRef.current.frequency.setTargetAtTime(preset.overtoneFreq, t, 0.9);
      }
      // Glide noise bandpass center
      if (noiseFilterRef.current) {
        noiseFilterRef.current.frequency.setTargetAtTime(preset.noiseBandpass, t, 0.8);
      }
    }
  }, [isPlaying]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <AmbientAudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        activePreset,
        currentPresetConfig: SOUNDSCAPE_PRESETS[activePreset],
        toggleAudio,
        setVolume,
        setPreset,
        toggleMute,
      }}
    >
      {children}
    </AmbientAudioContext.Provider>
  );
};

export const useAmbientAudio = () => {
  const context = useContext(AmbientAudioContext);
  if (!context) {
    throw new Error('useAmbientAudio must be used within an AmbientAudioProvider');
  }
  return context;
};

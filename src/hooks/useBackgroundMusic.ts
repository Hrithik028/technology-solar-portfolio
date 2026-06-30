import { useEffect, useRef } from 'react';
import { useGalaxyStore } from '../store/galaxyStore';

type SynthState = {
  context: AudioContext;
  master: GainNode;
  delay: DelayNode;
  feedback: GainNode;
  filter: BiquadFilterNode;
  intervalId: number;
};

const melody = [196, 246.94, 293.66, 369.99, 329.63, 246.94, 220, 293.66];

export function useBackgroundMusic() {
  const muted = useGalaxyStore((state) => state.muted);
  const synthRef = useRef<SynthState | null>(null);
  const armedRef = useRef(false);

  useEffect(() => {
    return () => {
      stopSynth(synthRef.current);
      synthRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (muted) {
      stopSynth(synthRef.current);
      synthRef.current = null;
      return undefined;
    }

    const start = () => {
      if (!synthRef.current) {
        synthRef.current = createSynth();
      }
      synthRef.current.context.resume().catch(() => undefined);
    };

    start();

    if (synthRef.current?.context.state === 'running') {
      return undefined;
    }

    if (!armedRef.current) {
      armedRef.current = true;
      window.addEventListener('pointerdown', start, { once: true });
      window.addEventListener('keydown', start, { once: true });
      window.addEventListener('wheel', start, { once: true });
    }

    return () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
      window.removeEventListener('wheel', start);
      armedRef.current = false;
    };
  }, [muted]);
}

function createSynth(): SynthState {
  const AudioContextClass =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const context = new AudioContextClass();
  const master = context.createGain();
  const filter = context.createBiquadFilter();
  const delay = context.createDelay(1.4);
  const feedback = context.createGain();

  master.gain.value = 0.045;
  filter.type = 'lowpass';
  filter.frequency.value = 1450;
  filter.Q.value = 0.72;
  delay.delayTime.value = 0.36;
  feedback.gain.value = 0.28;

  filter.connect(delay);
  filter.connect(master);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(master);
  master.connect(context.destination);

  let step = 0;
  const playStep = () => {
    const now = context.currentTime;
    const note = melody[step % melody.length];
    const octave = step % 8 < 4 ? 1 : 2;
    playTone(context, filter, note * octave, now, 0.38, 0.035);

    if (step % 4 === 0) {
      playTone(context, filter, note / 2, now, 0.72, 0.05, 'triangle');
    }

    if (step % 8 === 2) {
      playNoisePulse(context, filter, now);
    }

    step += 1;
  };

  playStep();
  const intervalId = window.setInterval(playStep, 420);

  return { context, master, delay, feedback, filter, intervalId };
}

function playTone(
  context: AudioContext,
  output: AudioNode,
  frequency: number,
  startTime: number,
  duration: number,
  level: number,
  type: OscillatorType = 'sine',
) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  oscillator.detune.setValueAtTime(Math.sin(startTime * 0.7) * 5, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(level, startTime + 0.045);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(output);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

function playNoisePulse(context: AudioContext, output: AudioNode, startTime: number) {
  const buffer = context.createBuffer(1, context.sampleRate * 0.18, context.sampleRate);
  const data = buffer.getChannelData(0);

  for (let index = 0; index < data.length; index += 1) {
    data[index] = (Math.random() * 2 - 1) * (1 - index / data.length);
  }

  const source = context.createBufferSource();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();

  filter.type = 'highpass';
  filter.frequency.value = 3800;
  gain.gain.setValueAtTime(0.018, startTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(output);
  source.start(startTime);
}

function stopSynth(synth: SynthState | null) {
  if (!synth) {
    return;
  }

  window.clearInterval(synth.intervalId);
  synth.master.gain.setTargetAtTime(0.0001, synth.context.currentTime, 0.04);
  window.setTimeout(() => {
    synth.context.close().catch(() => undefined);
  }, 140);
}

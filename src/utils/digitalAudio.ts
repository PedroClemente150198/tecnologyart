let audioContext: AudioContext | null = null;

type WindowWithAudioKit = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function getAudioContext() {
  if (audioContext) return audioContext;
  const AudioContextCtor = window.AudioContext ?? (window as WindowWithAudioKit).webkitAudioContext;
  if (!AudioContextCtor) return null;
  audioContext = new AudioContextCtor();
  return audioContext;
}

function scheduleDigitalSound(context: AudioContext) {
  const now = context.currentTime + 0.012;
  const output = context.createGain();
  const filter = context.createBiquadFilter();
  const delay = context.createDelay(0.08);
  const feedback = context.createGain();
  const main = context.createOscillator();
  const zap = context.createOscillator();
  const beam = context.createOscillator();

  output.gain.setValueAtTime(0.0001, now);
  output.gain.exponentialRampToValueAtTime(0.38, now + 0.008);
  output.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  filter.type = "highpass";
  filter.frequency.setValueAtTime(420, now);
  filter.frequency.exponentialRampToValueAtTime(1200, now + 0.16);
  filter.Q.setValueAtTime(7.5, now);

  main.type = "square";
  zap.type = "sawtooth";
  beam.type = "triangle";

  main.frequency.setValueAtTime(2200, now);
  main.frequency.exponentialRampToValueAtTime(240, now + 0.17);
  zap.frequency.setValueAtTime(1320, now + 0.012);
  zap.frequency.exponentialRampToValueAtTime(120, now + 0.13);
  beam.frequency.setValueAtTime(3300, now + 0.028);
  beam.frequency.exponentialRampToValueAtTime(740, now + 0.12);

  delay.delayTime.setValueAtTime(0.045, now);
  feedback.gain.setValueAtTime(0.14, now);

  main.connect(filter);
  zap.connect(filter);
  beam.connect(filter);
  filter.connect(output);
  output.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(context.destination);
  output.connect(context.destination);

  main.start(now);
  zap.start(now + 0.012);
  beam.start(now + 0.028);
  main.stop(now + 0.2);
  zap.stop(now + 0.16);
  beam.stop(now + 0.14);
}

export function playDigitalSound(enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  const context = getAudioContext();
  if (!context) return;

  if (context.state === "suspended") {
    void context.resume().then(() => scheduleDigitalSound(context));
    return;
  }

  scheduleDigitalSound(context);
}

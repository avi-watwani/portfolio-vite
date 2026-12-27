import { BOARD_SIZE } from "@/lib/knights-tour";

/** Raag Bhupali: Sa Re Ga Pa Dha, in semitones above Sa. */
const BHUPALI = [0, 2, 4, 7, 9];
const SA = 196;

let audio: AudioContext | null = null;

/** Plays the square's note: higher ranks and further files ring higher. */
export function playSquare(sq: number) {
  try {
    audio ??= new AudioContext();
    void audio.resume();
  } catch {
    return; // No Web Audio; the board still works in silence.
  }

  const col = sq % BOARD_SIZE;
  const rank = BOARD_SIZE - 1 - Math.floor(sq / BOARD_SIZE);
  const degree = col + rank;
  const semitones = BHUPALI[degree % 5] + 12 * Math.floor(degree / 5);
  const frequency = SA * 2 ** (semitones / 12);
  const now = audio.currentTime;

  // A struck-bar tone: a fundamental plus a short, bright overtone.
  for (const [ratio, level, decay] of [[1, 0.16, 0.9], [4, 0.035, 0.18]]) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.frequency.value = frequency * ratio;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain).connect(audio.destination);
    osc.start(now);
    osc.stop(now + decay + 0.05);
  }
}

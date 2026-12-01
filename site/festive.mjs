// A bright Jingle Bells arrangement with sleigh bells and a bouncy major-key backing.
const NOTES = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
const MELODY = [
  ['E', 1], ['E', 1], ['E', 2], ['E', 1], ['E', 1], ['E', 2],
  ['E', 1], ['G', 1], ['C', 1.5], ['D', .5], ['E', 4],
  ['F', 1], ['F', 1], ['F', 1.5], ['F', .5], ['F', 1], ['E', 1], ['E', 1], ['E', .5], ['E', .5],
  ['E', 1], ['D', 1], ['D', 1], ['E', 1], ['D', 2], ['G', 2],
  ['E', 1], ['E', 1], ['E', 2], ['E', 1], ['E', 1], ['E', 2],
  ['E', 1], ['G', 1], ['C', 1.5], ['D', .5], ['E', 4],
  ['F', 1], ['F', 1], ['F', 1.5], ['F', .5], ['F', 1], ['E', 1], ['E', 1], ['E', .5], ['E', .5],
  ['G', 1], ['G', 1], ['F', 1], ['D', 1], ['C', 4],
];

export function setupFestiveEffects() {
  const snow = document.querySelector('#snowfall');
  for (let index = 0; index < 28; index++) {
    const flake = document.createElement('span');
    flake.style.setProperty('--left', `${(index * 37.3) % 100}%`);
    flake.style.setProperty('--duration', `${14 + index % 13}s`);
    flake.style.setProperty('--delay', `${-index * 2.7}s`);
    flake.style.setProperty('--size', `${23 + index % 7}px`);
    flake.style.setProperty('--drift', `${index % 2 ? 38 : -38}px`);
    snow.append(flake);
  }

  const button = document.querySelector('#music-toggle');
  const label = document.querySelector('#music-label');
  let context;
  let loopTimer;

  function playPhrase() {
    const master = context.createGain();
    master.gain.value = .10;
    master.connect(context.destination);
    const beat = 60 / 156;
    const phraseStart = context.currentTime + .08;
    let start = phraseStart;
    function tone(frequency, at, duration, volume, type = 'sine') {
      const oscillator = context.createOscillator();
      const envelope = context.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      envelope.gain.setValueAtTime(.001, at);
      envelope.gain.exponentialRampToValueAtTime(volume, at + .006);
      envelope.gain.exponentialRampToValueAtTime(.001, at + duration);
      oscillator.connect(envelope);
      envelope.connect(master);
      oscillator.start(at);
      oscillator.stop(at + duration + .01);
    }
    for (const [note, length] of MELODY) {
      const duration = length * beat;
      tone(NOTES[note], start, Math.min(duration * .82, .55), .55, 'triangle');
      tone(NOTES[note] * 2, start, .12, .10);
      start += duration;
    }
    // Each four-beat bar has a bass pulse, offbeat chords, and light sleigh bells.
    const chords = [[130.81, 164.81, 196], [130.81, 164.81, 196], [130.81, 164.81, 196], [130.81, 164.81, 196], [174.61, 220, 261.63], [130.81, 164.81, 196], [146.83, 196, 246.94], [146.83, 196, 246.94], [130.81, 164.81, 196], [130.81, 164.81, 196], [130.81, 164.81, 196], [130.81, 164.81, 196], [174.61, 220, 261.63], [130.81, 164.81, 196], [146.83, 196, 246.94], [130.81, 164.81, 196]];
    const beats = Math.round((start - phraseStart) / beat);
    for (let index = 0; index < beats; index++) {
      const at = phraseStart + index * beat;
      const chord = chords[Math.floor(index / 4) % chords.length];
      if (index % 2 === 0) tone(chord[index % 4 === 0 ? 0 : 2], at, .20, .35, 'triangle');
      else for (const frequency of chord) tone(frequency * 2, at, .12, .10, 'triangle');
      for (const offset of [0, .5]) {
        tone(6200, at + offset * beat, .035, .045);
        tone(8350, at + offset * beat, .025, .025);
      }
    }
    // Disconnect each phrase's finished graph before scheduling another loop.
    loopTimer = setTimeout(() => { master.disconnect(); playPhrase(); }, (start - context.currentTime + .10) * 1000);
  }

  async function stopMusic() {
    clearTimeout(loopTimer);
    const previous = context;
    context = null;
    if (previous && previous.state !== 'closed') await previous.close();
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Play Christmas music');
    label.textContent = 'Music off';
  }

  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      if (context) await stopMusic();
      else {
        context = new AudioContext();
        await context.resume();
        playPhrase();
        button.setAttribute('aria-pressed', 'true');
        button.setAttribute('aria-label', 'Turn off Christmas music');
        label.textContent = 'Music on';
      }
    } catch (error) {
      await stopMusic();
      label.textContent = 'Audio unavailable';
      button.setAttribute('aria-label', 'Retry Christmas music');
      console.warn('Christmas music could not start.', error);
    } finally {
      button.disabled = false;
    }
  });
  window.addEventListener('pagehide', stopMusic);
}

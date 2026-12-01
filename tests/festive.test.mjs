import assert from 'node:assert/strict';
import { setupFestiveEffects } from '../site/festive.mjs';

const button = { disabled: false, attributes: {}, listeners: {}, setAttribute(key, value) { this.attributes[key] = value; }, addEventListener(name, callback) { this.listeners[name] = callback; } };
const label = { textContent: 'Music off' };
const snow = { append() {} };
const pageEvents = {};
const contexts = [];
let pendingLoops = 0;
const saved = { document: globalThis.document, window: globalThis.window, AudioContext: globalThis.AudioContext, setTimeout, clearTimeout };

try {
  globalThis.document = {
    querySelector: selector => ({ '#music-toggle': button, '#music-label': label, '#snowfall': snow })[selector],
    createElement: () => ({ style: { setProperty() {} } }),
  };
  globalThis.window = { addEventListener(name, callback) { pageEvents[name] = callback; } };
  globalThis.setTimeout = () => { pendingLoops++; return 1; };
  globalThis.clearTimeout = id => { if (id) pendingLoops--; };
  globalThis.AudioContext = class {
    constructor() { this.currentTime = 0; this.state = 'suspended'; this.notes = 0; this.voices = []; contexts.push(this); }
    async resume() { this.state = 'running'; }
    async close() { this.state = 'closed'; }
    createGain() { return { gain: { value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, disconnect() {} }; }
    createOscillator() {
      this.notes++;
      const voice = { frequency: { value: 0 }, connect() {}, start(at) { this.startTime = at; }, stop() {} };
      this.voices.push(voice);
      return voice;
    }
  };
  setupFestiveEffects();
  assert.equal(contexts.length, 0, 'Loading the page must not start music.');
  await button.listeners.click();
  assert.equal(contexts[0].state, 'running');
  assert.ok(contexts[0].notes > 0, 'Enabling music schedules actual sound.');
  assert.ok(contexts[0].voices.some(voice => voice.frequency.value < 300), 'The arrangement includes a bass accompaniment.');
  assert.ok(contexts[0].voices.some(voice => voice.frequency.value > 5000), 'The arrangement includes sleigh-bell accents.');
  assert.ok(Math.max(...contexts[0].voices.map(voice => voice.startTime)) < 26, 'The refrain uses the upbeat tempo.');
  assert.equal(button.attributes['aria-pressed'], 'true');
  assert.equal(label.textContent, 'Music on');
  assert.equal(button.disabled, false);
  await button.listeners.click();
  assert.equal(contexts[0].state, 'closed', 'Turning music off stops the audio context.');
  assert.equal(pendingLoops, 0, 'Turning music off cancels the next phrase.');
  assert.equal(button.attributes['aria-pressed'], 'false');
  await button.listeners.click();
  assert.equal(contexts[1].state, 'running', 'Music can restart after being stopped.');
  await pageEvents.pagehide();
  assert.equal(contexts[1].state, 'closed');
  assert.equal(pendingLoops, 0);
  console.log('Passed: music is opt-in, starts, stops completely, restarts, and cleans up on page exit.');
} finally {
  Object.assign(globalThis, saved);
}

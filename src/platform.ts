// Storage, speech and sound. Everything here fails soft: a missing capability never breaks the lesson.
import { IS_ALEF, IS_OWNER, IS_THAI, IS_TINYEN, IS_TOTS, STORAGE_KEY as KEY, USER_NAME } from './course';
import { HEBREW_AUDIO } from './alef/letters';
import { TOTS_AUDIO } from './tots/numbers';
import { TINY_EN_AUDIO, TINY_HE_AUDIO } from './tinyen/letters';
import { WORDS_EN_AUDIO, WORDS_HE_AUDIO } from './littleWords/data';
import { dropUnpracticed, initialState, repairPlans, resetLevels, State } from './engine';
import { audioName, THAI_AUDIO } from './thai';
import { forSpeech, recordingName } from './speech';
let memory: string | null = null;

export function load(): State {
  let raw: string | null = memory;
  try { raw = localStorage.getItem(KEY) ?? raw; } catch { /* memory only */ }
  if (!raw) return initialState();
  try {
    const parsed = JSON.parse(raw);
    const base = initialState();
    const st: State = { ...base, ...parsed, name: USER_NAME || parsed.name, settings: { ...base.settings, ...parsed.settings } };
    let fixed = repairPlans(IS_THAI ? dropUnpracticed(st) : st);
    // Guy asked once to relearn the connecting words and extra adjectives after the chapters were reordered (1.52).
    if (IS_THAI && IS_OWNER) fixed = resetLevels(fixed, 'thai-order-1', [8, 9]);
    if (fixed !== st) save(fixed);
    return fixed;
  } catch { return initialState(); }
}

export function save(st: State) {
  memory = JSON.stringify(st);
  try { localStorage.setItem(KEY, memory); } catch { /* memory only */ }
}

export async function askPersistence() {
  try { if (navigator.storage?.persist) await navigator.storage.persist(); } catch { /* optional */ }
}

// ---------- Speech ----------
let voices: SpeechSynthesisVoice[] = [];
const synth = () => (typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null);

function refreshVoices() { const s = synth(); if (s) voices = s.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en')); }
if (synth()) { refreshVoices(); try { synth()!.addEventListener('voiceschanged', refreshVoices); } catch { /* old Safari */ } }

export const englishVoices = () => { refreshVoices(); return voices; };
export const canSpeak = () => IS_THAI || !!synth();

// "I can't hear" (a public place): listening questions turn into their silent version. Memory only, so it ends when the app is reopened.
let deaf = false;
const hearSubs = new Set<() => void>();
export const canHear = () => !deaf && canSpeak();
export function cantHear() { deaf = true; try { synth()?.cancel(); } catch { /* nothing playing */ } hearSubs.forEach((f) => f()); }
export const onHearing = (f: () => void) => { hearSubs.add(f); return () => { hearSubs.delete(f); }; };
/** A Thai voice on the phone, for text that has no recording (such as a built number). */
export const hasThaiVoice = () => { try { return !!synth()?.getVoices().some((o) => o.lang.toLowerCase().startsWith('th')); } catch { return false; } };

function bestVoice(name: string) {
  refreshVoices();
  const chosen = voices.find((v) => v.name === name);
  if (chosen) return chosen;
  const rank = (v: SpeechSynthesisVoice) => (/samantha|ava|allison|google us|jenny|aria/i.test(v.name) ? 3 : 0) + (/en[-_]us/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0);
  return [...voices].sort((a, b) => rank(b) - rank(a))[0];
}

// ---------- Thai recordings ----------
const THAI_TEXT = new Map(THAI_AUDIO.map((a) => [a.en, a.th]));
const recordings = new Map<string, Promise<AudioBuffer>>();
let playing: AudioBufferSourceNode | null = null;
/** Parts of a joined prompt already scheduled to play. They are stopped with it. */
let queued: AudioBufferSourceNode[] = [];
const stopQueued = () => { for (const q of queued) { try { q.stop(); } catch { /* already over */ } } queued = []; };
let turn = 0;

/** Plays part of a longer recording, such as a song, exactly from one second to another. */
const longs = new Map<string, Promise<AudioBuffer>>();
export function playPart(url: string, from: number, to: number, onEnd?: () => void) {
  const mine = ++turn;
  try { playing?.stop(); } catch { /* already over */ } stopQueued();
  playing = null;
  try { synth()?.cancel(); } catch { /* no voice */ }
  try { (navigator as unknown as { audioSession?: { type: string } }).audioSession!.type = 'playback'; } catch { /* other phones */ }
  const c = audio();
  if (!c) { onEnd?.(); return; }
  let p = longs.get(url);
  if (!p) { p = fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }).then((b) => c.decodeAudioData(b)); p.catch(() => longs.delete(url)); longs.set(url, p); }
  p.then((buffer) => {
    if (mine !== turn) return;
    const src = c.createBufferSource(), gain = c.createGain();
    src.buffer = buffer; src.connect(gain); gain.connect(c.destination);
    const now = c.currentTime, len = Math.max(0.05, to - from);
    // A short fade at the end, so that a cut in the middle of the music does not click.
    gain.gain.setValueAtTime(1, now + len - 0.06); gain.gain.linearRampToValueAtTime(0, now + len);
    src.onended = () => { if (mine === turn) onEnd?.(); };
    src.start(now, from, len);
    playing = src;
  }).catch(() => { if (mine === turn) onEnd?.(); });
}
/** Stops whatever is playing. */
export function stopSound() { ++turn; try { playing?.stop(); } catch { /* already over */ } stopQueued(); playing = null; try { synth()?.cancel(); } catch { /* no voice */ } }

function recording(th: string, c: AudioContext, dir = 'th') {
  let p = recordings.get(th);
  if (!p) {
    p = fetch(`audio/${dir}/${recordingName(th, dir)}.mp3`)
      .then((r) => { if (!r.ok) throw new Error('missing'); return r.arrayBuffer(); })
      .then((b) => c.decodeAudioData(b));
    p.catch(() => recordings.delete(th));
    recordings.set(th, p);
  }
  return p;
}

/** Saves every recording on the device in the background, so Thai works offline. Thai devices only. */
export async function saveThaiRecordings() {
  if (!IS_THAI || !('caches' in window)) return;
  try {
    const cache = await caches.open('thai-audio');
    const queue = THAI_AUDIO.map((a) => `audio/th/${audioName(a.th)}.mp3`);
    const worker = async () => {
      for (let url = queue.pop(); url; url = queue.pop()) {
        try { if (!(await cache.match(url))) await cache.add(url); } catch { /* the next launch tries again */ }
      }
    };
    await Promise.all([worker(), worker(), worker()]);
  } catch { /* optional */ }
}

/** The phone's Thai voice, for a recording that is not available. */
function speakThaiVoice(th: string) {
  const s = synth();
  if (!s) return;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(th);
    u.lang = 'th-TH';
    const v = s.getVoices().find((o) => o.lang.toLowerCase().replace('_', '-').startsWith('th'));
    if (v) u.voice = v;
    u.rate = 0.85;
    s.speak(u);
  } catch { /* no audio */ }
}

const RECORDED = new Set(THAI_AUDIO.map((a) => a.th));
/** Says any Thai text: the recording when there is one, otherwise the phone's Thai voice. */
/** Whether this Thai text can be heard here: a recording, or a Thai voice on the phone. */
export const canSayThai = (th: string) => RECORDED.has(th) || hasThaiVoice();
export function speakThaiText(th: string) {
  if (RECORDED.has(th)) { playThai(th); return; }
  ++turn; try { playing?.stop(); } catch { /* already over */ } stopQueued(); playing = null;
  speakThaiVoice(th);
}

function speakThai(text: string) {
  const th = THAI_TEXT.get(text);
  if (th) playThai(th);
}

function playThai(th: string) {
  const mine = ++turn;
  try { playing?.stop(); } catch { /* already over */ } stopQueued();
  playing = null;
  // On iPhone this lets the recording play when the silent switch is on, as a video would.
  try { (navigator as unknown as { audioSession?: { type: string } }).audioSession!.type = 'playback'; } catch { /* other phones */ }
  const c = audio();
  if (!c) { speakThaiVoice(th); return; }
  recording(th, c).then((buffer) => {
    if (mine !== turn) return;
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.connect(c.destination);
    src.start();
    playing = src;
  }).catch(() => { if (mine === turn) speakThaiVoice(th); });
}

/** Saves the alef-bet sentences on the device in the background, on the children's course only. */
export async function saveHebrewRecordings() {
  if ((!IS_ALEF && !IS_TOTS && !IS_TINYEN) || !('caches' in window)) return;
  try {
    const cache = await caches.open('hebrew-audio');
    const queue = IS_TINYEN
      ? [...new Set([...TINY_HE_AUDIO, ...WORDS_HE_AUDIO])].map((t) => `audio/he/${recordingName(t, 'he')}.mp3`).concat([...new Set([...TINY_EN_AUDIO, ...WORDS_EN_AUDIO])].map((t) => `audio/en/${audioName(t)}.mp3`))
      : (IS_TOTS ? TOTS_AUDIO : [...new Set([...HEBREW_AUDIO, ...WORDS_HE_AUDIO])]).map((t) => `audio/he/${recordingName(t, 'he')}.mp3`);
    const worker = async () => { for (let url = queue.pop(); url; url = queue.pop()) { try { if (!(await cache.match(url))) await cache.add(url); } catch { /* the next launch tries again */ } } };
    await Promise.all([worker(), worker(), worker()]);
  } catch { /* optional */ }
}

/** Says a sentence from the alef-bet course: its recording if there is one, otherwise the phone's Hebrew voice. */
export function sayHebrew(text: string) {
  const mine = ++turn;
  try { playing?.stop(); } catch { /* already over */ } stopQueued();
  playing = null;
  try { synth()?.cancel(); } catch { /* no voice */ }
  try { (navigator as unknown as { audioSession?: { type: string } }).audioSession!.type = 'playback'; } catch { /* other phones */ }
  const c = audio();
  if (!c) { speakHebrew(text); return; }
  recording(text, c, 'he').then((buffer) => {
    if (mine !== turn) return;
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.connect(c.destination);
    src.start();
    playing = src;
  }).catch(() => { if (mine === turn) speakHebrew(text); });
}

/** Plays sentences one after another, such as a Hebrew question and then an English word. A missing recording falls back to the phone's voice. */
export function sayInTurn(parts: { text: string; lang: 'he' | 'en' }[]) {
  const mine = ++turn;
  try { playing?.stop(); } catch { /* already over */ } stopQueued();
  playing = null;
  try { synth()?.cancel(); } catch { /* no voice */ }
  try { (navigator as unknown as { audioSession?: { type: string } }).audioSession!.type = 'playback'; } catch { /* other phones */ }
  const c = audio();
  const voice = (p: { text: string; lang: 'he' | 'en' }) => { const s = synth(); if (!s) return; try { const u = new SpeechSynthesisUtterance(p.lang === 'he' ? forSpeech(p.text) : p.text); u.lang = p.lang === 'he' ? 'he-IL' : 'en-US'; const v = s.getVoices().find((o) => (p.lang === 'he' ? /^(he|iw)/i : /^en/i).test(o.lang)); if (v) u.voice = v; u.rate = 0.9; s.speak(u); } catch { /* no audio */ } };
  if (!c) { parts.forEach(voice); return; }
  // All parts load together and play back to back, with the silence at each recording's edges cut,
  // so there is no pause between the Hebrew question and the English letter for a child to answer into.
  const GAP = 0.12;
  Promise.all(parts.map((p) => recording(p.text, c, p.lang).catch(() => null))).then((buffers) => {
    if (mine !== turn) return;
    let at = c.currentTime + 0.02;
    const play = (i: number) => {
      if (i >= parts.length || mine !== turn) return;
      const buffer = buffers[i];
      if (!buffer) {
        // A missing recording: the phone's voice says it, and the next part follows when it ends.
        const s = synth(); voice(parts[i]);
        const wait = () => { if (mine !== turn) return; if (s?.speaking) setTimeout(wait, 100); else { at = c.currentTime + GAP; play(i + 1); } };
        setTimeout(wait, 300);
        return;
      }
      const clip = trim(c, buffer);
      const src = c.createBufferSource();
      src.buffer = clip;
      src.connect(c.destination);
      src.start(at);
      playing = src; queued.push(src);
      at += clip.duration + GAP;
      if (buffers[i + 1]) play(i + 1); else src.onended = () => { at = Math.max(at, c.currentTime); play(i + 1); };
    };
    play(0);
  });
}

/**
 * The recording without the quiet padding at its edges, as a buffer of its own.
 * Playing a copy, with no offset or duration passed to start(), matters on iPhone: Safari counts the duration
 * at the device's sample rate, so a 24 kHz recording on a 48 kHz phone was cut to half its length.
 */
const trimmed = new WeakMap<AudioBuffer, AudioBuffer>();
export function soundEdges(b: AudioBuffer): [number, number] {
  const d = b.getChannelData(0), limit = 0.02, pad = Math.floor(b.sampleRate * 0.04);
  let first = 0, last = d.length - 1;
  while (first < d.length && Math.abs(d[first]) < limit) first++;
  while (last > first && Math.abs(d[last]) < limit) last--;
  return first >= last ? [0, b.duration] : [Math.max(0, first - pad) / b.sampleRate, Math.min(d.length, last + pad) / b.sampleRate];
}
function trim(c: BaseAudioContext, b: AudioBuffer): AudioBuffer {
  const known = trimmed.get(b);
  if (known) return known;
  const [from, to] = soundEdges(b);
  const start = Math.floor(from * b.sampleRate), length = Math.max(1, Math.floor((to - from) * b.sampleRate));
  let out = b;
  try {
    out = c.createBuffer(b.numberOfChannels, length, b.sampleRate);
    for (let ch = 0; ch < b.numberOfChannels; ch++) out.getChannelData(ch).set(b.getChannelData(ch).subarray(start, start + length));
  } catch { out = b; }
  trimmed.set(b, out);
  return out;
}

export function speak(text: string, opts: { voice?: string; rate?: number } = {}) {
  if (IS_THAI) { speakThai(text); return; }
  const s = synth();
  if (!s) return;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    const v = bestVoice(opts.voice ?? '');
    if (v) u.voice = v;
    u.rate = opts.rate ?? 0.9;
    s.speak(u);
  } catch { /* no audio */ }
}

/** Reads a Hebrew word problem aloud, so that reading never hides what she can do in math. */
export function speakHebrew(text: string) {
  const s = synth();
  if (!s) return;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(forSpeech(text).replace(/\[\[|\]\]/g, '').replace(/(\d+)%/g, '$1 אחוז').replace(/[־]/g, ' '));
    u.lang = 'he-IL';
    const v = s.getVoices().find((o) => /^(he|iw)/i.test(o.lang));
    if (v) u.voice = v;
    u.rate = 0.9;
    s.speak(u);
  } catch { /* no audio */ }
}

// ---------- Sound effects ----------
let ctx: AudioContext | null = null;
function audio() {
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx ??= new Ctor();
    // iOS leaves the context 'interrupted' (not 'suspended') after switching apps.
    if (ctx.state !== 'running') void ctx.resume().catch(() => {});
    return ctx;
  } catch { return null; }
}

// Back from another app, sound fails in ways that depend on timing: the context may still be 'interrupted',
// may say 'running' yet stay silent (iPhone), and a context made or resumed without a touch stays muted.
// So nothing is closed on return. The first touch after it makes a fresh context inside the touch, as phones
// require, and plays a moment of silence to open it; the phone's voice is cleared and woken at the same time.
let freshOnTouch = false;
function newContext() {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const c = new Ctor();
  try {
    const b = c.createBuffer(1, 1, 22050), src = c.createBufferSource();
    src.buffer = b; src.connect(c.destination); src.start(0);
  } catch { /* nothing to open */ }
  return c;
}
function wakeOnTouch() {
  try { synth()?.resume(); } catch { /* no voice */ }
  if (!freshOnTouch && ctx?.state === 'running') return;
  const wasFresh = freshOnTouch;
  freshOnTouch = false;
  try { (navigator as unknown as { audioSession?: { type: string } }).audioSession!.type = 'playback'; } catch { /* other phones */ }
  try {
    const old = ctx;
    // Anything still playing in the old context stops with it (the very first touch has nothing to stop).
    if (old) stopSound();
    ctx = newContext();
    const made = ctx;
    void made.resume().catch(() => {});
    if (old) void old.close().catch(() => {});
    // Still not playing a moment later: the next touch tries again.
    setTimeout(() => { if (ctx === made && made.state !== 'running') freshOnTouch = true; }, 400);
  } catch { /* no audio on this device */ }
  // iPhone's voice also needs a touch after coming back: a silent sentence inside this one opens it.
  if (wasFresh) {
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth()?.speak(u); } catch { /* no voice */ }
  }
}
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    try { synth()?.cancel(); synth()?.resume(); } catch { /* no voice */ }
    freshOnTouch = true;
    // Where the phone allows it without a touch (most Android), sound comes back right away.
    if (ctx && ctx.state !== 'running') void ctx.resume().catch(() => {});
  });
  // iPhone opens sound only when the finger lifts (touchend), on a click or a key, never on touching down.
  for (const ev of ['touchend', 'click', 'keydown']) document.addEventListener(ev, wakeOnTouch, { capture: true, passive: true });
}
function tone(freq: number, at: number, dur: number, vol = 0.08, type: OscillatorType = 'triangle') {
  const c = audio();
  if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  const t = c.currentTime + at;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  tap: () => tone(620, 0, 0.07, 0.05),
  good: () => { tone(660, 0, 0.14); tone(880, 0.09, 0.2); },
  bad: () => tone(196, 0, 0.2, 0.06, 'sine'),
  flip: () => tone(420, 0, 0.09, 0.05),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.32, 0.08)),
};

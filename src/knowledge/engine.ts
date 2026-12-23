// Rules for the knowledge courses: pure functions over plain state, no DOM and no storage.
//   understanding = first-try answers in the lesson   remembering = key points in spaced review
import { COURSE_ID, CourseId, USER_ID } from '../course';
import { Lesson, LESSONS, QuizQ } from './lessons';
import { ORDER } from './order';

export interface Metric { box: number; due: number; flag: boolean; ok: number; no: number; last: number }
export interface LessonState { done: number; pass: boolean; ok: number; all: number; due: number; recalled?: boolean; miss?: number[] }
export type Step = { t: 'key'; id: string } | { t: 'lesson'; id: string } | { t: 'recall'; id: string } | { t: 'review'; ids: string[]; n: number; unit?: boolean };
export interface Plan { day: number; steps: Step[]; at: number; bonus?: boolean; extra?: boolean; practice?: boolean; seed?: number }
export interface DayLog { fresh: number; ok: number; no: number; done: boolean; sec?: number }
export interface KState { v: 1; name: string; onboarded: boolean; lessons: Record<string, LessonState>; keys: Record<string, Metric>; days: Record<string, DayLog>; plan: Plan | null; reviews?: number[]; extraReviews?: number[]; settings: { sound: boolean; wiki: boolean } }

const INTERVALS = [0, 1, 2, 4, 8, 16, 32, 64];
export const SOLID = 3, KEYS_PER_DAY = 5, PASS = 2 / 3;
/** Every new lesson opens with a recall of the one before it, and after every REVIEW_EVERY lessons comes a review of them. Both ask ASKED questions on a lesson. */
export const REVIEW_EVERY = 5, ASKED = 9;
/** Practice on a lesson she chose asks a share of its questions. */
export const practiceCount = (id: string) => Math.max(1, Math.round(LESSON[id].qs.length * 0.65));
export const dayNumber = (d: Date = new Date()) => Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5 + 0.5);
export const initial = (): KState => ({ v: 1, name: '', onboarded: false, lessons: {}, keys: {}, days: {}, plan: null, settings: { sound: true, wiki: false } });
export const dayLog = (st: KState, d: number): DayLog => st.days[d] ?? { fresh: 0, ok: 0, no: 0, done: false };
const RANK: Record<string, number> = Object.fromEntries(Object.entries(ORDER).flatMap(([c, ids]) => ids!.map((id, i) => [`${c}.${id}`, i])));
const rank = (l: Lesson) => RANK[l.id] ?? (ORDER[l.course] ? 1e6 : l.level);
const visible = (c: CourseId) => LESSONS.filter((l) => l.course === c && (!l.only || !USER_ID || l.only.includes(USER_ID)));
/** The course's main path. Enrichment lessons are not in it: they are never the next lesson, never block it, and are counted apart. */
export const lessonsOf = (c: CourseId = COURSE_ID): Lesson[] => visible(c).filter((l) => !l.unit).sort((a, b) => rank(a) - rank(b));
/** The enrichment units of a course, in order, each with its lessons in order. */
export const unitsOf = (c: CourseId = COURSE_ID): [string, Lesson[]][] => {
  const units = new Map<string, Lesson[]>();
  for (const l of visible(c)) if (l.unit) units.set(l.unit, [...(units.get(l.unit) ?? []), l]);
  return [...units];
};
export const enrichmentOf = (c: CourseId = COURSE_ID) => unitsOf(c).flatMap(([, list]) => list);
/** Enrichment is one sequence across its units, drafts included: a lesson waits for all the ones before it, also for one not written yet. One already read stays open. */
const sequenceOf = (c: CourseId) => LESSONS.filter((l) => l.course === c && l.unit);
export const isLocked = (st: KState, l: Lesson) => { const all = sequenceOf(l.course); return !st.lessons[l.id] && all.slice(0, all.indexOf(l)).some((x) => !st.lessons[x.id]?.pass); };
/** The next lesson of the sequence. It can be a draft, and then there is nothing new to read until it is written. */
export const nextEnrichment = (st: KState, c: CourseId = COURSE_ID) => sequenceOf(c).find((l) => !st.lessons[l.id]?.pass);
/** Today's practice, if it was left in the middle. A single lesson or a practice she chose is not the day's plan. */
export const openPlan = (st: KState, today: number) => (st.plan && st.plan.day === today && st.plan.at < st.plan.steps.length && !st.plan.extra && !st.plan.practice ? st.plan : null);
export const LESSON: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
export const keyOf = (id: string): QuizQ => { const [l, i] = id.split('#'); return LESSON[l].keys[Number(i)]; };
export const nextLesson = (st: KState, c: CourseId = COURSE_ID) => lessonsOf(c).find((l) => !st.lessons[l.id]) ?? null;

function shuffle<T>(a: T[], rnd: () => number): T[] { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }

export function buildPlan(st: KState, today: number, o: { bonus?: boolean; extra?: boolean; rnd?: () => number } = {}, c: CourseId = COURSE_ID): Plan {
  const rnd = o.rnd ?? Math.random, steps: Step[] = [];
  // A lesson opens with its text, so reading comes first and review questions follow.
  const mine = Object.entries(st.keys).filter(([id]) => id.startsWith(`${c}.`) && LESSON[id.split('#')[0]]); // a removed lesson's keys stay in old progress
  if (!o.bonus) {
    const due = mine.filter(([, m]) => o.extra || m.due <= today).sort((a, b) => Number(b[1].flag) - Number(a[1].flag) || a[1].due - b[1].due);
    shuffle(due.slice(0, KEYS_PER_DAY * 2), rnd).slice(0, KEYS_PER_DAY).forEach(([id]) => steps.push({ t: 'key', id }));
  }
  // A lesson that did not pass blocks the next topic until it passes.
  if (!o.extra) {
    const again = lessonsOf(c).find((l) => { const s = st.lessons[l.id]; return s && !s.pass; });
    const review = again ? null : reviewDue(st, c);
    const topic = again ?? lessonsOf(c).find((l) => !st.lessons[l.id]);
    if (review) steps.push(review);
    else if (topic) {
      // Before every new topic, also on the same day, she recalls the previous lesson, and only it. The text is there to look back at, but not open.
      const prev = learned(st, c).at(-1);
      if (!again && prev && !st.lessons[prev.id].recalled) steps.push({ t: 'recall', id: prev.id });
      steps.push({ t: 'lesson', id: topic.id });
    }
  }
  const rank = (x: Step) => (x.t === 'recall' ? 0 : x.t === 'key' ? 2 : 1);
  steps.sort((x, y) => rank(x) - rank(y));
  return { day: today, steps, at: 0, bonus: o.bonus, extra: o.extra };
}

/** Lessons she has read in this course, in the order she read them. */
export const learned = (st: KState, c: CourseId = COURSE_ID, from = lessonsOf(c)) => from.filter((l) => st.lessons[l.id]).sort((a, b) => st.lessons[a.id].done - st.lessons[b.id].done);
/** After every five lessons, and before the sixth, comes a review alone: no new text, questions from those five with their texts to look back at. */
export function reviewDue(st: KState, c: CourseId = COURSE_ID, list = learned(st, c), seen = st.reviews ?? []): Step | null {
  const n = Math.floor(list.length / REVIEW_EVERY) * REVIEW_EVERY;
  if (n === 0 || seen.includes(n)) return null;
  return { t: 'review', ids: list.slice(n - REVIEW_EVERY, n).map((l) => l.id), n };
}
/** Picks questions from a lesson for a recall or a review, in a fixed order for the day so returning to it does not reshuffle. */
export function pickQs(id: string, count: number, seed: number, mixed = false): [string, number][] {
  const qs = LESSON[id].qs.map((_, i) => i);
  let x = seed % 2147483647 || 1; const r = () => (x = (x * 48271) % 2147483647) / 2147483647;
  const pick = shuffle(qs, r).slice(0, count);
  return (mixed ? pick : pick.sort((a, b) => a - b)).map((i) => [id, i]);
}
/** The recall's questions are fixed by the day the lesson was first read, so the review knows which they were without saving them. */
export const recallQs = (st: KState, id: string) => pickQs(id, ASKED, (st.lessons[id]?.done ?? 0) * 7 + 1);
/** The review's questions on a lesson: first those the recall does not ask, and only when they run out, those it does. */
export function reviewQs(st: KState, id: string): [string, number][] {
  const asked = new Set(recallQs(st, id).map(([, i]) => i)), all = pickQs(id, LESSON[id].qs.length, (st.lessons[id]?.done ?? 0) * 7 + 2, true);
  return [...all.filter(([, i]) => !asked.has(i)), ...all.filter(([, i]) => asked.has(i))].slice(0, ASKED).sort((a, b) => a[1] - b[1]);
}
/** One lesson on its own: an enrichment lesson, or one that did not pass and is tried again. */
export const retryPlan = (id: string, today: number): Plan => ({ day: today, steps: [{ t: 'lesson', id }], at: 0, extra: true });
/** An enrichment lesson opens like a day of the main path: a recall of the one before it comes first, and after every five a review comes alone. */
export function enrichPlan(st: KState, id: string, today: number): Plan {
  const plan = retryPlan(id, today);
  if (st.lessons[id]) return plan;
  const c = LESSON[id].course, read = learned(st, c, enrichmentOf(c)), prev = read.at(-1);
  const review = reviewDue(st, c, read, st.extraReviews ?? []);
  if (review?.t === 'review') return { ...plan, steps: [{ ...review, unit: true }] };
  if (prev && !st.lessons[prev.id].recalled) plan.steps.unshift({ t: 'recall', id: prev.id });
  return plan;
}
/** Questions for practice on a lesson: the ones she got wrong in the lesson come first, the rest are random, and all are mixed. */
export function practiceQs(id: string, count: number, seed: number, miss: number[] = []): [string, number][] {
  let x = seed % 2147483647 || 1; const r = () => (x = (x * 48271) % 2147483647) / 2147483647;
  const n = LESSON[id].qs.length, wrong = shuffle(miss.filter((i) => i < n), r), rest = shuffle(LESSON[id].qs.map((_, i) => i).filter((i) => !wrong.includes(i)), r);
  return shuffle([...wrong, ...rest].slice(0, count), r).map((i) => [id, i]);
}
/** Practice on one lesson she chose: a share of its questions in random order. It does not change the lesson's progress. */
export const practicePlan = (id: string, today: number, seed = Math.floor(Math.random() * 1e9)): Plan => ({ day: today, steps: [{ t: 'recall', id }], at: 0, extra: true, practice: true, seed });
/** Marks a recall or a review as done and counts its first-try answers in the day's log. */
export function finishReview(st: KState, step: Step, ok: number, all: number, today: number): KState {
  const log = dayLog(st, today), days = { ...st.days, [today]: { ...log, ok: log.ok + ok, no: log.no + all - ok } };
  if (step.t === 'recall') return { ...st, days, lessons: { ...st.lessons, [step.id]: { ...st.lessons[step.id], recalled: true } } };
  if (step.t === 'review' && step.unit) return { ...st, days, extraReviews: [...(st.extraReviews ?? []), step.n] };
  if (step.t === 'review') return { ...st, days, reviews: [...(st.reviews ?? []), step.n] };
  return st;
}

/** A lesson is passed on two thirds of first-try answers. Otherwise it can be tried again right away, as many times as needed. */
export const passes = (ok: number, all: number) => all === 0 || ok / all >= PASS;
/** How many first-try answers a lesson of `all` questions needs. */
export const needed = (all: number) => Math.ceil(all * PASS - 1e-9);
export function finishLesson(st: KState, id: string, ok: number, all: number, today: number, miss: number[] = []): KState {
  const first = !st.lessons[id], pass = passes(ok, all), log = dayLog(st, today);
  const keys = { ...st.keys };
  LESSON[id].keys.forEach((_, i) => { const k = `${id}#${i}`; keys[k] ??= { box: 0, due: today + 1, flag: false, ok: 0, no: 0, last: -1 }; });
  return { ...st, keys, lessons: { ...st.lessons, [id]: { done: st.lessons[id]?.done ?? today, pass, ok, all, due: pass ? today + 1 : today, miss } }, days: { ...st.days, [today]: { ...log, fresh: log.fresh + (first ? 1 : 0), ok: log.ok + ok, no: log.no + (all - ok) } } };
}

export function answerKey(st: KState, id: string, correct: boolean, today: number): KState {
  const m = st.keys[id] ?? { box: 0, due: 0, flag: false, ok: 0, no: 0, last: -1 }, n = { ...m }, log = dayLog(st, today);
  if (correct) { n.ok++; if (n.last !== today) { n.box = Math.min(INTERVALS.length - 1, n.box + 1); n.due = today + INTERVALS[n.box]; n.flag = false; } }
  else { n.no++; n.box = Math.max(0, n.box - 2); n.flag = true; n.due = today + 1; }
  n.last = today;
  return { ...st, keys: { ...st.keys, [id]: n }, days: { ...st.days, [today]: { ...log, ok: log.ok + (correct ? 1 : 0), no: log.no + (correct ? 0 : 1) } } };
}

export function advance(st: KState): KState {
  if (!st.plan) return st;
  const at = st.plan.at + 1, today = st.plan.day, log = dayLog(st, today);
  const finished = at >= st.plan.steps.length && !st.plan.extra && !st.plan.bonus;
  return { ...st, plan: { ...st.plan, at }, days: finished ? { ...st.days, [today]: { ...log, done: true } } : st.days };
}
export const addTime = (st: KState, day: number, sec: number): KState => { const log = dayLog(st, day); return { ...st, days: { ...st.days, [day]: { ...log, sec: (log.sec ?? 0) + sec } } }; };
export const isSolid = (st: KState, l: Lesson) => !!st.lessons[l.id]?.pass && l.keys.every((_, i) => (st.keys[`${l.id}#${i}`]?.box ?? 0) >= SOLID);
export const statusOf = (st: KState, l: Lesson) => { const s = st.lessons[l.id]; if (!s) return 'מחכה לך'; if (!s.pass) return s.due <= dayNumber() ? 'חוזר היום' : 'חוזר מחר'; return isSolid(st, l) ? 'מבוסס' : 'עבר'; };

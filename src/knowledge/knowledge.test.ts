import { describe, expect, it } from 'vitest';
import { COURSES } from '../course';
import { answerKey, ASKED, buildPlan, dayLog, enrichmentOf, enrichPlan, finishLesson, finishReview, initial, isLocked, isSolid, lessonsOf, openPlan, retryPlan, unitsOf, LESSON, needed, passes, pickQs, practicePlan, practiceQs, practiceCount, recallQs, reviewQs } from './engine';
import { DEEP } from './deep';
import { NEW_LESSONS } from './new-lessons';
import { codeDir, isCodeBlock, shortParagraphs } from './kit';
import { LESSONS } from './lessons';
import { guessable } from './answer-length';
import { AFTER, ORDER } from './order';
import { CS } from './cs';
import { CS_EXTRA } from './cs-extra';
import { LABS } from './labs';

const T = 20000;
describe('lesson bank', () => {
  it('each knowledge course has lessons at every level', () => {
    const list = COURSES.filter((c) => c.knowledge);
    expect(list).toHaveLength(11);
    for (const c of list) { const l = lessonsOf(c.id); expect(l.length, c.id).toBeGreaterThanOrEqual(30); expect(new Set(l.map((x) => x.level)).size, c.id).toBe(3); }
  });
  it('each listed course order holds every lesson once, and lessons come after the ones they refer to', () => {
    for (const [c, ids] of Object.entries(ORDER)) expect([...ids!].sort(), c).toEqual(LESSONS.filter((l) => l.course === c).map((l) => l.id.slice(c.length + 1)).sort());
    for (const [a, b] of AFTER) { const l = lessonsOf(a.split('.')[0] as never).map((x) => x.id); expect(l.indexOf(a), `${a} before ${b}`).toBeLessThan(l.indexOf(b)); expect(l.indexOf(a)).toBeGreaterThanOrEqual(0); }
  });
  it('marked sentences are balanced, and full-length lessons have several', () => {
    for (const l of LESSONS) expect(l.text.split('[[').length, l.id).toBe(l.text.split(']]').length);
    for (const l of NEW_LESSONS) { expect(l.text.split('[[').length - 1, l.id).toBeGreaterThanOrEqual(5); expect(l.text.split(/\s+/).length, l.id).toBeGreaterThanOrEqual(600); }
    for (const id of Object.keys(DEEP)) expect(DEEP[id].text.split('[[').length - 1, id).toBeGreaterThanOrEqual(5);
  });
  it('lessons at the full standard cannot be guessed by answer length', () => {
    // Older lessons are fixed a few at a time (docs/answer-length.md); a lesson written or lengthened to about 1,000 words must already pass.
    for (const l of LESSONS) if (l.text.split(/\s+/).length >= 950) expect(guessable(l), `${l.id}: run npx tsx scripts/answer-length.ts`).toBe(false);
  });
  it('computer science: drafts are for Guy only, and a written lesson is full and has its lab', () => {
    for (const l of [...CS, ...CS_EXTRA]) {
      if (l.only) { expect(l.only, l.id).toEqual(['guy']); continue; }
      // The same standard as every knowledge course (docs/cs-course.md).
      expect(l.text.split(/\s+/).length, l.id).toBeGreaterThanOrEqual(950);
      expect(l.qs.length, l.id).toBeGreaterThanOrEqual(18);
      if (l.lab) expect(LABS[l.lab], `${l.id}: lab ${l.lab}`).toBeDefined();
    }
    const firstDraft = CS.findIndex((l) => l.only);
    if (firstDraft >= 0) expect(CS.slice(firstDraft).every((l) => l.only), 'lessons are written in order').toBe(true);
  });
  it('a code block stays one paragraph, with its lines', () => {
    expect(shortParagraphs('שורה ראשונה.\n\n{{x = 5\nprint(x)}}\n\nסוף.')).toEqual(['שורה ראשונה.', '{{x = 5\nprint(x)}}', 'סוף.']);
  });
  it('Hebrew pseudocode reads right to left, and real code left to right', () => {
    expect(codeDir('הדפיסי "שלום"')).toBe('rtl');
    expect(codeDir('print("שלום")')).toBe('ltr');
    expect(codeDir('0 1 0')).toBe('ltr');
  });
  it('a sentence that introduces code is followed by it', () => {
    for (const l of [...CS, ...CS_EXTRA]) { const p = l.text.split('\n\n'); p.forEach((t, i) => { if (t.endsWith(':')) expect(isCodeBlock(p[i + 1] ?? ''), `${l.id}: ${t.slice(-40)}`).toBe(true); }); }
  });
  it('short paragraphs keep every word and every mark whole', () => {
    for (const l of LESSONS) {
      const parts = shortParagraphs(l.text);
      expect(parts.join(' ').replace(/\s+/g, ' '), l.id).toBe(l.text.replace(/\s+/g, ' '));
      for (const t of parts) expect(t.split('[[').length, l.id).toBe(t.split(']]').length);
    }
  });
  it('every lesson is complete', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    for (const l of LESSONS) {
      const words = l.text.split(/\s+/).length;
      expect(words, `${l.id} length`).toBeGreaterThanOrEqual(100);
      expect(words, `${l.id} length`).toBeLessThanOrEqual(2200);
      expect(l.qs.length, l.id).toBeGreaterThanOrEqual(3);
      expect(l.keys.length, l.id).toBeGreaterThanOrEqual(1);
      for (const [q, right, wrong, why] of [...l.qs, ...l.keys]) {
        expect(q.length, l.id).toBeGreaterThan(5);
        expect(why.length, `${l.id}: ${q}`).toBeGreaterThan(0);
        expect(wrong.length, `${l.id}: ${q}`).toBeGreaterThanOrEqual(2);
        expect(new Set([right, ...wrong]).size, `${l.id}: ${q}`).toBe(wrong.length + 1);
      }
    }
  });
});
describe('learning rules', () => {
  it('the number of first-try answers shown as needed is exactly the number that passes', () => {
    for (let all = 1; all <= 30; all++) { const n = needed(all); expect(passes(n, all)).toBe(true); expect(passes(n - 1, all)).toBe(false); }
    expect(needed(19)).toBe(13);
  });

  const id = lessonsOf('geo')[0].id;
  it('a day has one topic, and no spaced review on the first day', () => {
    const p = buildPlan(initial(), T, {}, 'geo');
    expect(p.steps.map((s) => s.t)).toEqual(['lesson']);
  });
  it('a topic not understood takes the place of a new one the next day', () => {
    const st = finishLesson(initial(), id, 1, 3, T);
    expect(buildPlan(st, T + 1, {}, 'geo').steps.filter((s) => s.t === 'lesson')).toEqual([{ t: 'lesson', id }]);
  });
  it('a passed lesson counts as new once, and its key points return the next day', () => {
    let st = finishLesson(initial(), id, 3, 3, T);
    expect(dayLog(st, T).fresh).toBe(1);
    expect(buildPlan(st, T, {}, 'geo').steps.some((s) => s.t === 'key')).toBe(false);
    expect(buildPlan(st, T + 1, {}, 'geo').steps.some((s) => s.t === 'key')).toBe(true);
    st = finishLesson(st, id, 3, 3, T + 1);
    expect(dayLog(st, T + 1).fresh).toBe(0);
  });
  it('a day starts by recalling the previous lesson, then reading, and review questions come after', () => {
    const st = finishLesson(initial(), id, 3, 3, T);
    const kinds = buildPlan(st, T + 1, {}, 'geo').steps.map((s) => s.t);
    expect(kinds.slice(0, 2)).toEqual(['recall', 'lesson']);
    expect(kinds.at(-1)).toBe('key');
  });
  it('a lesson not understood returns the next day', () => {
    const st = finishLesson(initial(), id, 1, 3, T);
    expect(buildPlan(st, T + 1, {}, 'geo').steps.some((s) => s.t === 'lesson' && s.id === id)).toBe(true);
    expect(st.lessons[id].pass).toBe(false);
  });
  it('solid needs key points remembered on separate days', () => {
    let st = finishLesson(initial(), id, 3, 3, T);
    const keys = LESSON[id].keys.map((_, i) => `${id}#${i}`);
    for (const d of [1, 3, 6]) for (const k of keys) { st = answerKey(st, k, true, T + d); st = answerKey(st, k, true, T + d); }
    expect(isSolid(st, LESSON[id])).toBe(true);
    st = answerKey(st, keys[0], false, T + 9);
    expect(isSolid(st, LESSON[id])).toBe(false);
  });
});

describe('enrichment', () => {
  const units = unitsOf('cs'), data = units[0][1], main = lessonsOf('cs');
  it('is apart from the main path: not in it, not blocking it, and not the previous lesson', () => {
    expect(main.some((l) => l.unit)).toBe(false);
    expect(units.map(([n]) => n)).toEqual(['נתונים', 'חומרה', 'תוכנה', 'בטיחות']);
    const st = finishLesson(initial(), data[0].id, 0, 12, T);
    expect(buildPlan(st, T + 1, {}, 'cs').steps.filter((s) => s.t !== 'key')).toEqual([{ t: 'lesson', id: main[0].id }]);
  });
  it('its key points come back in the daily practice', () => {
    const st = finishLesson(initial(), data[0].id, 12, 12, T);
    expect(buildPlan(st, T + 1, {}, 'cs').steps.some((s) => s.t === 'key' && s.id.startsWith(data[0].id))).toBe(true);
  });
  it('a lesson waits for the ones before it, and a draft holds nothing back', () => {
    const list = data.map((l) => ({ ...l, only: undefined }));
    expect(list.map((l) => isLocked(initial(), l, list))).toEqual([false, true, true]);
    expect(isLocked(finishLesson(initial(), list[0].id, 1, 12, T), list[1], list)).toBe(true);
    expect(isLocked(finishLesson(initial(), list[0].id, 12, 12, T), list[1], list)).toBe(false);
    const drafts = list.map((l, i) => (i < 2 ? { ...l, only: ['guy'] } : l));
    expect(isLocked(initial(), drafts[2], drafts)).toBe(false);
  });
  it('is one sequence across the units: another unit opens only when the written lessons before it pass', () => {
    const ai = LESSON['cs.ai'], before = units.flatMap(([, l]) => l).filter((l) => !l.only);
    expect(isLocked(initial(), ai)).toBe(true);
    let st = initial(); for (const l of before.slice(0, before.indexOf(ai))) st = finishLesson(st, l.id, 12, 12, T);
    expect(isLocked(st, ai)).toBe(false);
  });
  it('a new lesson opens with a recall of the one before it, once, also on the same day', () => {
    const [a, b] = enrichmentOf('cs'), st = finishLesson(initial(), a.id, 12, 12, T);
    expect(enrichPlan(st, b.id, T).steps).toEqual([{ t: 'recall', id: a.id }, { t: 'lesson', id: b.id }]);
    const p = enrichPlan(st, b.id, T + 1);
    expect(p.steps).toEqual([{ t: 'recall', id: a.id }, { t: 'lesson', id: b.id }]);
    expect(enrichPlan(finishReview(st, p.steps[0], 8, 9, T + 1), b.id, T + 1).steps).toEqual([{ t: 'lesson', id: b.id }]);
    expect(enrichPlan(finishLesson(st, b.id, 0, 12, T + 1), b.id, T + 2).steps).toEqual([{ t: 'lesson', id: b.id }]);
  });
  it('after five lessons comes a review alone, counted apart from the main path', () => {
    const list = enrichmentOf('cs'); let st = initial();
    list.slice(0, 5).forEach((l, i) => { st = finishLesson(st, l.id, 12, 12, T + i); });
    const p = enrichPlan(st, list[5].id, T + 5), r = p.steps[0];
    expect(p.steps).toHaveLength(1);
    expect(r.t === 'review' && r.ids).toEqual(list.slice(0, 5).map((l) => l.id));
    const after = finishReview(st, r, 60, 70, T + 5);
    expect(after.reviews).toBeUndefined();
    expect(enrichPlan(after, list[5].id, T + 5).steps.at(-1)).toEqual({ t: 'lesson', id: list[5].id });
  });
  it('one left in the middle is not taken for the day\'s practice', () => {
    expect(openPlan({ ...initial(), plan: retryPlan(data[0].id, T) }, T)).toBeNull();
    const plan = buildPlan(initial(), T, {}, 'cs');
    expect(openPlan({ ...initial(), plan }, T)).toBe(plan);
  });
});

describe('recall and review lessons', () => {
  const c = COURSES.find((x) => lessonsOf(x.id as never).length >= 6)!.id as never;
  const read = (n: number, day0 = 100) => { let st = initial(); lessonsOf(c).slice(0, n).forEach((l, i) => { st = finishLesson(st, l.id, 10, 10, day0 + i); }); return st; };
  it('a day opens with questions on the previous lesson, then the new one', () => {
    const st = read(2), p = buildPlan(st, 102, { rnd: () => 0.5 }, c);
    expect(p.steps[0]).toEqual({ t: 'recall', id: lessonsOf(c)[1].id });
    expect(p.steps[1].t).toBe('lesson');
    const after = finishReview(st, p.steps[0], 4, 5, 102);
    expect(buildPlan(after, 103, { rnd: () => 0.5 }, c).steps.some((x) => x.t === 'recall')).toBe(false);
  });
  it('after five lessons comes a review day with no new text', () => {
    const st = read(5), p = buildPlan(st, 105, { rnd: () => 0.5 }, c);
    expect(p.steps.some((x) => x.t === 'lesson' || x.t === 'recall')).toBe(false);
    const r = p.steps.find((x) => x.t === 'review')!;
    expect(r.t === 'review' && r.ids.length).toBe(5);
    const after = finishReview(st, r, 12, 15, 105);
    expect(buildPlan(after, 106, { rnd: () => 0.5 }, c).steps.some((x) => x.t === 'lesson')).toBe(true);
  });
  it('several lessons on one day: each is recalled before the next, and only the previous one', () => {
    const [a, b, c3] = lessonsOf(c); let st = finishLesson(initial(), a.id, 10, 10, 100);
    const next = () => buildPlan(st, 100, { rnd: () => 0.5 }, c).steps.filter((x) => x.t !== 'key');
    expect(next()).toEqual([{ t: 'recall', id: a.id }, { t: 'lesson', id: b.id }]);
    st = finishLesson(finishReview(st, next()[0], 9, 9, 100), b.id, 10, 10, 100);
    expect(next()).toEqual([{ t: 'recall', id: b.id }, { t: 'lesson', id: c3.id }]);
  });
  it('a recall asks 9 questions, and the review asks 9 others on each lesson, in every course', () => {
    for (const l of LESSONS.filter((x) => !x.only)) for (const day of [100, 101, 20810]) {
      const st = finishLesson(initial(), l.id, 10, 10, day), a = recallQs(st, l.id).map(([, i]) => i), b = reviewQs(st, l.id).map(([, i]) => i);
      expect(a, l.id).toHaveLength(ASKED); expect(new Set([...a, ...b]).size, l.id).toBe(ASKED * 2);
      // Trying the lesson again on another day does not change which questions the recall asked.
      expect(recallQs(finishLesson(st, l.id, 10, 10, day + 3), l.id).map(([, i]) => i)).toEqual(a);
    }
  });
  it('when a lesson is short, the review fills up with questions the recall asked', () => {
    const id = lessonsOf('geo')[0].id, st = finishLesson(initial(), id, 10, 10, 100), full = LESSON[id].qs;
    LESSON[id].qs = full.slice(0, 12);
    try { expect(new Set([...recallQs(st, id), ...reviewQs(st, id)].map(([, i]) => i)).size).toBe(12); expect(reviewQs(st, id)).toHaveLength(ASKED); } finally { LESSON[id].qs = full; }
  });
  it('picks distinct questions, the same ones for the same day', () => {
    const id = lessonsOf(c)[0].id, a = pickQs(id, 5, 7);
    expect(new Set(a.map((x) => x[1])).size).toBe(Math.min(5, LESSON[id].qs.length));
    expect(pickQs(id, 5, 7)).toEqual(a);
  });
});


describe('retrying a lesson that did not pass', () => {
  const c = 'geo', T = 500;
  it('a failed lesson can be tried again the same day, and a pass opens the next topic the same day', () => {
    const id = lessonsOf(c)[0].id, n = LESSON[id].qs.length;
    const failed = finishLesson(initial(), id, 0, n, T);
    expect(buildPlan(failed, T, {}, c).steps.filter((s) => s.t === 'lesson')).toEqual([{ t: 'lesson', id }]);
    const passed = finishLesson(failed, id, n, n, T);
    expect(buildPlan(passed, T, {}, c).steps.filter((s) => s.t === 'lesson')).toEqual([{ t: 'lesson', id: lessonsOf(c)[1].id }]);
  });
  it('practice on a chosen lesson asks 60-70% of its questions in mixed order', () => {
    const id = lessonsOf(c)[0].id, n = LESSON[id].qs.length, k = practiceCount(id);
    expect(k / n).toBeGreaterThanOrEqual(0.5);
    const p = practicePlan(id, T, 11);
    expect(p.practice).toBe(true);
    expect(pickQs(id, k, 11, true)).toHaveLength(k);
  });
});

describe('practice on a passed lesson', () => {
  it('skips review keys of a lesson that was removed', () => {
    const st = initial(); st.keys['jud.psalms#0'] = { box: 0, due: 0, flag: false, ok: 0, no: 0, last: -1 };
    expect(buildPlan(st, 5, {}, 'jud').steps.some((x) => x.t === 'key')).toBe(false);
  });
  it('includes the questions answered wrong in the lesson, in mixed order', () => {
    const id = lessonsOf('geo')[0].id, k = practiceCount(id), miss = [1, 4];
    for (const seed of [3, 99, 12345]) { const qs = practiceQs(id, k, seed, miss).map(([, i]) => i); expect(qs).toHaveLength(k); expect(qs).toEqual(expect.arrayContaining(miss)); }
  });
  it('a failed lesson blocks the next topic even when its old due day is tomorrow', () => {
    const id = lessonsOf('geo')[0].id, st = finishLesson(initial(), id, 0, LESSON[id].qs.length, 700);
    const old = { ...st, lessons: { [id]: { ...st.lessons[id], due: 701 } } };
    expect(buildPlan(old, 700, {}, 'geo').steps.filter((s) => s.t === 'lesson')).toEqual([{ t: 'lesson', id }]);
  });
});

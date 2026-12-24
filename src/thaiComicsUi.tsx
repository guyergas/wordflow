// The Thai comic practice: reading a chapter page by page, and a quiz on its drawings. Rules: docs/thai-comics.md.
import { useMemo, useState } from 'react';
import { State } from './engine';
import { pushProgress } from './progressSync';
import { sfx, speakThaiText } from './platform';
import { COMIC_CHAPTERS, ComicChapter, ComicLine, comicImage, comicKnown, comicOptions, comicQuiz, freshComics, linesOf, markComic, nextChapter, PAGE_SIZE, PANEL_SHAPES, PANELS, readChapters } from './thaiComics';

type Update = (fn: (s: State) => State) => void;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const comics = (st: State) => st.comics ?? freshComics();
export function comicCardText(st: State): string {
  const cs = comics(st), read = readChapters(cs), next = nextChapter(cs);
  if (!read.length) return `${COMIC_CHAPTERS.length} פרקים מצוירים. כל ציור מלמד משפט שלם`;
  const lines = linesOf(read);
  return `${read.length}/${COMIC_CHAPTERS.length} פרקים · ${comicKnown(cs, lines)}/${lines.length} משפטים${next ? ` · הבא: ${next.title}` : ''}`;
}

function Breakdown({ line }: { line: ComicLine }) {
  return (
    <div className="cm-line">
      <button type="button" className="cm-play" aria-label="השמעה" onClick={() => speakThaiText(line.th)}>▶</button>
      <div>
        <b>{line.he}{line.heard && <small> (כך עונים לך)</small>}</b>
        <div className="cm-words" dir="ltr">{line.words.map((w, i) => <span key={i} className={w.key ? 'key' : ''}><i>{w.tr}</i>{w.he}</span>)}</div>
      </div>
    </div>
  );
}

function Top({ at, of, label, onExit }: { at: number; of: number; label: string; onExit: () => void }) {
  return (
    <div className="s-top">
      <button type="button" className="round" aria-label="יציאה" onClick={onExit}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" d="m6 6 12 12M18 6 6 18" /></svg></button>
      <div className="thin grow-bar"><span style={{ width: `${(at / of) * 100}%` }} /></div>
      <span className="topic">{label}</span>
    </div>
  );
}

function Read({ ch, onDone, onExit }: { ch: ComicChapter; onDone: () => void; onExit: () => void }) {
  const [page, setPage] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const pg = ch.pages[page];
  const go = (p: number) => { setPage(p); setSel(null); window.scrollTo(0, 0); };
  const tap = (i: number) => { setSel(i); speakThaiText(pg.lines[i].th); };
  return (
    <div className="session cm">
      <Top at={page} of={ch.pages.length} label={`עמוד ${page + 1} מתוך ${ch.pages.length}`} onExit={onExit} />
      <h2 className="cm-title">{pg.title}</h2>
      <p className="cm-hint">לחיצה על חלק בציור משמיעה את המשפט ומראה את המילים שלו.</p>
      <div className="cm-art" dir="ltr">
        <img src={comicImage(ch.id, page)} alt={pg.lines.map((l) => l.he).join(' ')} width={PAGE_SIZE.w} height={PAGE_SIZE.h} />
        {PANEL_SHAPES.map((shape, i) => {
          const xs = shape.map((q) => q[0]), ys = shape.map((q) => q[1]);
          const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
          return (
            <button key={i} type="button" aria-label={`השמעה: ${pg.lines[i].he}`} onClick={() => tap(i)}
              style={{ left: pct(x, PAGE_SIZE.w), top: pct(y, PAGE_SIZE.h), width: pct(w, PAGE_SIZE.w), height: pct(h, PAGE_SIZE.h), clipPath: `polygon(${shape.map(([px, py]) => `${pct(px - x, w)} ${pct(py - y, h)}`).join(', ')})` }} />
          );
        })}
        {sel !== null && <svg className="cm-mark" viewBox={`0 0 ${PAGE_SIZE.w} ${PAGE_SIZE.h}`} aria-hidden="true"><polygon points={PANEL_SHAPES[sel].map((q) => q.join(',')).join(' ')} /></svg>}
      </div>
      <div className="cm-dock">
        {sel !== null ? <Breakdown line={pg.lines[sel]} /> : <p className="cm-note">{pg.note}</p>}
        <div className="cm-nav">
          {page > 0 && <button type="button" className="ans quiet" onClick={() => go(page - 1)}>הקודם</button>}
          {page < ch.pages.length - 1
            ? <button type="button" className="cta" onClick={() => go(page + 1)}>לעמוד הבא</button>
            : <button type="button" className="cta" onClick={onDone}>סיימתי לקרוא</button>}
        </div>
      </div>
    </div>
  );
}

/** One panel of a page, cut out of the drawing that has no text. */
function Panel({ line }: { line: ComicLine }) {
  const [x, y, w, h] = PANELS[line.panel];
  return (
    <div className={`cm-crop ${h > w ? 'tall' : ''}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <img src={comicImage(line.chapter, line.page, true)} alt="" style={{ width: pct(PAGE_SIZE.w, w), left: pct(-x, w), top: pct(-y, h) }} />
    </div>
  );
}

function Quiz({ st, lines, today, update, onDone, onExit }: { st: State; lines: ComicLine[]; today: number; update: Update; onDone: (ok: number, all: number) => void; onExit: () => void }) {
  const queue = useMemo(() => comicQuiz(comics(st), lines), []);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const line = queue[at];
  const opts = useMemo(() => comicOptions(line, lines), [line.id]);
  const pick = (o: ComicLine) => {
    if (picked) return;
    const ok = o.id === line.id;
    setPicked(o.id);
    if (ok) setScore((n) => n + 1);
    if (st.settings.sound) (ok ? sfx.good : sfx.bad)();
    update((s) => ({ ...s, comics: markComic(comics(s), line.id, ok, today) }));
    setTimeout(() => speakThaiText(line.th), 350);
  };
  const next = () => { if (at + 1 >= queue.length) { onDone(score, queue.length); return; } setPicked(null); setAt(at + 1); window.scrollTo(0, 0); };
  return (
    <div className="session cm" key={at}>
      <Top at={at} of={queue.length} label={`${at + 1} מתוך ${queue.length}`} onExit={onExit} />
      <p className="prompt">{line.heard ? 'מה עונים לך כאן?' : 'מה אומרים כאן?'}</p>
      <Panel line={line} />
      {!picked && <p className="cm-hint">הכפתור העגול משמיע את המשפט. לחיצה על המשפט עצמו בוחרת בו.</p>}
      <div className="cm-opts" dir="ltr">
        {opts.map((o) => (
          <div key={o.id} className="cm-opt">
            <button type="button" className="cm-play" aria-label="השמעה" onClick={() => speakThaiText(o.th)}>▶</button>
            <button type="button" onClick={() => pick(o)} className={`ans ans-en ${picked && o.id === line.id ? 'right' : ''} ${picked === o.id && o.id !== line.id ? 'wrong' : ''}`}>{o.tr}</button>
          </div>
        ))}
      </div>
      {picked && <div className={`feedback ${picked === line.id ? 'good' : 'soft'}`} role="status"><Breakdown line={line} /><button type="button" className="cta" onClick={next}>הבא</button></div>}
    </div>
  );
}

export function ComicSession({ st, update, today, onExit }: { st: State; update: Update; today: number; onExit: () => void }) {
  const cs = comics(st);
  const [mode, setMode] = useState<'menu' | 'read' | 'quiz' | 'quiz-done'>(readChapters(cs).length ? 'menu' : 'read');
  const [ch, setCh] = useState<ComicChapter>(() => nextChapter(cs) ?? COMIC_CHAPTERS[0]);
  const [pool, setPool] = useState<ComicLine[]>([]);
  const [result, setResult] = useState({ ok: 0, all: 0 });
  const read = readChapters(cs), next = nextChapter(cs), known = linesOf(read);
  const open = (c: ComicChapter) => { setCh(c); setMode('read'); window.scrollTo(0, 0); };
  const quiz = (lines: ComicLine[]) => { setPool(lines); setMode('quiz'); window.scrollTo(0, 0); };
  if (mode === 'read') return <Read key={ch.id} ch={ch} onExit={() => (read.length ? setMode('menu') : onExit())} onDone={() => { update((s) => ({ ...s, comics: { ...comics(s), read: { ...comics(s).read, [ch.id]: comics(s).read[ch.id] ?? today } } })); pushProgress(); setMode('menu'); window.scrollTo(0, 0); }} />;
  if (mode === 'quiz') return <Quiz st={st} lines={pool} today={today} update={update} onExit={() => setMode('menu')} onDone={(ok, n) => { setResult({ ok, all: n }); pushProgress(); setMode('quiz-done'); }} />;
  return (
    <div className="session cm">
      <Top at={read.length} of={COMIC_CHAPTERS.length} label={`${read.length}/${COMIC_CHAPTERS.length} פרקים`} onExit={onExit} />
      <h2 className="cm-title">{mode === 'quiz-done' ? `${result.ok} מתוך ${result.all} נכונים` : 'קומיקס'}</h2>
      <p className="cm-hint">{comicKnown(cs, known)} מתוך {known.length} משפטים כבר יושבים.</p>
      {known.length > 0 && <button type="button" className="cta" onClick={() => quiz(known)}>{mode === 'quiz-done' ? 'עוד סיבוב תרגול' : 'תרגול מכל מה שקראת'}</button>}
      {next && <button type="button" className={known.length ? 'ans' : 'cta'} onClick={() => open(next)}>פרק חדש: {next.title}</button>}
      <div className="cm-list">
        {read.map((c) => { const lines = linesOf([c]); return (
          <div key={c.id} className="cm-row">
            <span><b>{COMIC_CHAPTERS.indexOf(c) + 1}. {c.title}</b><small>{comicKnown(cs, lines)}/{lines.length} משפטים</small></span>
            <button type="button" className="ans quiet" onClick={() => open(c)}>קריאה</button>
            <button type="button" className="ans quiet" onClick={() => quiz(lines)}>תרגול</button>
          </div>
        ); })}
      </div>
    </div>
  );
}

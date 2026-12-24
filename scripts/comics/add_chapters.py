# Adds chapters to src/thaiComics.ts from a compact text file: python3 scripts/comics/add_chapters.py <file>
# File format: "## ch11 | title", then per page "# page title # note" and four lines "hebrew | thai | words",
# where words are transliterations separated by spaces; * marks a key word, =gloss gives a Hebrew gloss (use _ for a space),
# K is khráp and Q is mǎi. A word with no gloss takes the gloss it already has elsewhere in the file or in thaiComics.ts.
import re, sys
src = 'src/thaiComics.ts'
ts = open(src, encoding='utf8').read()
gloss = {'khráp': 'סיומת נימוס', 'mǎi': 'מילת שאלה'}
for m in re.finditer(r'[;|]\*?([^=;|\n`]+)=([^;|\n`]+)', ts): gloss.setdefault(m.group(1), m.group(2))
text = open(sys.argv[1], encoding='utf8').read()
for m in re.finditer(r'(?:^|\s)\*?([^\s=|]+)=([^\s|]+)', text): gloss.setdefault(m.group(1), m.group(2).replace('_', ' '))
out, missing, chapter, pages = [], set(), None, []
def flush():
    if chapter: out.append("  %s: {\n    title: '%s',\n    pages: [\n%s\n    ],\n  },\n" % (chapter[0], chapter[1], '\n'.join('      `%s`,' % p for p in pages)))
for raw in text.split('\n'):
    line = raw.strip()
    if not line: continue
    if line.startswith('## '):
        flush(); cid, title = [x.strip() for x in line[3:].split('|')]; chapter, pages = (cid, title), []
    elif line.startswith('# '):
        _, t, note = [x.strip() for x in line.split('#')]; pages.append(t + '#' + note)
    else:
        he, th, ws = [x.strip() for x in line.split('|')]
        words = []
        for w in ws.split():
            key = w.startswith('*'); w = w.lstrip('*')
            w = {'K': 'khráp', 'Q': 'mǎi'}.get(w, w)
            tr, _, g = w.partition('=')
            g = g.replace('_', ' ') or gloss.get(tr)
            if not g: missing.add(tr); g = '?'
            words.append((tr, g, key))
        heard = he.startswith('>')
        tr = ' '.join(w[0] for w in words)
        pages[-1] += '\n%s|%s|%s|%s' % (he, tr, th, ';'.join(('*' if k else '') + t + '=' + g for t, g, k in words))
flush()
if missing: sys.exit('missing glosses: ' + ' '.join(sorted(missing)))
anchor = "};\n\nexport const COMIC_CHAPTERS"
assert anchor in ts
open(src, 'w', encoding='utf8').write(ts.replace(anchor, ''.join(out) + anchor))
print('added', len(out), 'chapters')

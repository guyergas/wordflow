# Computer science course (`cs`)

For Ayala, 12. Lessons live in `src/knowledge/cs.ts`, in course order. A lesson not yet written is a draft, `D(...)`, shown only to Guy. One lesson is written per day, always the first draft in the file.

Next to the main path there is **enrichment** (`src/knowledge/cs-extra.ts`): see "Enrichment" below. The nightly run writes one lesson of each.

## Writing the next lesson

1. Take the first `D(...)` in `src/knowledge/cs.ts`. Keep its id, level, title and lab name.
2. Replace it with a full lesson: `C('id', level, 'title', 'Hebrew Wikipedia page', \`text\`, 'idea', qs, keys)`. If the draft names a lab, write `{ ...C(...), lab: 'name' }` and build the lab (below).
3. Run `npm test` and `npm run build`. Both must pass.
4. Bump the last number of `version` in `package.json` (a new lesson is content, not a feature).
5. Commit to `main` with the message `cs: lesson <id>` and push. The push deploys the site.

If a test fails and the fix is not clear, do not push. Leave the draft in place and report what failed.

## The lesson

- **Text:** 950–1,100 words, the same standard as every knowledge course (the parent's decision, Dec 2026). Natural, simple Hebrew, in feminine address (״דמייני״, ״שימי לב״). Paragraphs separated by a blank line. One new idea per lesson. Reach the length with more worked examples, one more way to see the same idea, a common mistake and a true story, never with padding or a second new idea. Everyday examples from a 12-year-old's life: a recipe, a game, a line at the canteen, a playlist, a phone.
- **Marks:** 8–11 whole important sentences in `[[...]]`.
- **Questions:** 18–22 multiple-choice, in the order of the text, `[question, right, [wrong, wrong], why]`. Mostly tracing and understanding: ״מה תדפיס התוכנית?״, ״כמה פעמים תרוץ הלולאה?״, ״איפה הבאג?״, ״מה הערך של x בסוף?״. The `why` is one short sentence. Keys: 1–2 review questions on the main idea.
- **Answer length:** keep options about the same length, and vary which one is longest (docs/lesson-writing.md, ״Answer length״).
- **Build on earlier lessons only.** Never explain a topic that has its own later lesson: mention it at most, or say it comes later. Remind briefly of an earlier idea the lesson uses (״זוכרת את הלולאה?״).
- **Accuracy:** only well-established facts. Check names and dates with WebSearch, or leave them out.

## Code

- Code goes in `{{...}}`. A paragraph that is all code, `{{...}}` with lines inside, is a code block. Python and numbers show left to right; Hebrew pseudocode, with no Latin letter in the block, shows right to left. Inline code in a sentence, question, answer or `why`: `{{x = 5}}`.
- Inside the text (a template literal) never use a backtick or `${`. Never write `[[` or `]]` in code; use `[ [` for a nested list if ever needed.
- Code is short: up to 8 lines. It is read and traced, never run.
- **Units 1–2:** Hebrew pseudocode only: ״חזרי 5 פעמים:״, ״אם ... אז:״, ״אחרת:״, ״הדפיסי ...״, with indentation for the body.
- **Unit 3 (from `language`):** each example in pseudocode and then the same in Python.
- **Units 4–7:** Python, with Hebrew explanations around it. Hebrew text inside Python strings is fine (`print("שלום")`), but keep variable names in English.

## Labs

A lab is an interactive exercise shown under the text, before the questions. It lives in `src/knowledge/labs/<name>.tsx` as a React component with no props, and is registered in `LABS` in `src/knowledge/labs/index.ts`.

- Small and self-contained: its own state with `useState`, no storage and no sync. A clear goal, a ״נסי שוב״ button, and a short success message.
- Large buttons for a phone. Hebrew interface in feminine address; numbers and code left to right (`dir="ltr"`).
- Use the existing classes (`card`, `cta`, `ans`, `feedback good`) rather than new styles; add a few lines to `src/styles.css` only if needed.
- Add a vitest test for the lab's logic: keep the logic in plain functions in the same file and test them.

The labs: `stack-queue` (push and pop on a stack and a queue side by side, see who leaves first), `guess-number` (the computer picks 1–100, she guesses with higher or lower, and the lab shows how halving always wins in 7), `sort-cards` (swap neighbouring cards until sorted, counting the swaps), `merge` (merge two sorted rows into one by picking the smaller front card), `hanoi` (move 3, then 4 disks), `maze` (a grid maze explored step by step, deep with a stack or wide with a queue).

## Syllabus

1. How a computer thinks: algorithm, sequence, conditions, bugs.
2. Loops and variables: loops, loop-until, variables, count-sum.
3. From Hebrew to Python: language, py-print, py-variables, py-if, py-loops, py-errors.
4. Data structures: lists, stack, queue (lab).
5. Searching and sorting: linear-search, binary-search (lab), bubble-sort (lab), selection-sort, merge-sort (lab), counting-steps.
6. Recursion: functions, recursion (the computer keeps the calls on a stack), hanoi (lab).
7. Graphs and problems: graphs, maze (lab; with a stack it goes deep, with a queue it spreads out and finds the shortest way), shortest-path, greedy.

## Enrichment

The children see it as ״איך דברים עובדים״. How the phone and the computer work: 18 lessons in 4 units, for anyone in the course. It is open from the first day, as one sequence across the units, in the order of the file: each lesson opens after the ones before it pass. A draft holds back everything after it, so the drafts are written in the order of the file and none is skipped. Enrichment never blocks the main path, is never its next lesson, and is counted apart. Its key questions join the daily review.

Writing one: take the first `D(...)` in `src/knowledge/cs-extra.ts` and follow the rules above, with these differences:

- **It stands on its own.** She may start enrichment on her first day in the course, so never rely on the main path. Earlier enrichment lessons may be recalled briefly (״זוכרת את הבייטים?״).
- **No code,** not even pseudocode. Examples come from her phone, her games and her friends.
- **No live numbers** that change every year (prices, storage sizes of a model, version numbers), unless checked and given with the year.
- **Safety unit:** calm and practical, never frightening. What to do, whom to tell (a parent), and that being tricked is not her fault. No instructions for breaking in or for tricking others.
- **Not repeated here,** because the science course has a lesson on it: how a message crosses the internet, robots, batteries.
- Commit message: `cs: enrichment <id>`.

1. Data: binary, encoding, gigabyte (lab `data-plan`).
2. Hardware: inside-phone, touchscreen, wifi, bluetooth, cellular, gps. The three wireless lessons share one idea, data carried by radio waves, so `wifi` explains it and the next two only recall it. `wifi`: the router and the phone talk by radio, why it weakens behind walls, and that Wi-Fi is not the internet itself. `bluetooth`: two devices close together, pairing, little battery and little data, and when it is used instead of Wi-Fi. `cellular`: antennas that each cover an area, passing from one to the next on the move, and that this is what the data package counts.
3. Software: operating-system, updates, cloud, compression, recommendations, ai (moved from the science course).
4. Safety: passwords, encryption (lab `cipher`), malware.

Labs: `data-plan` (choose hours a day of music, short videos and films, and see on which day a 50 GB package runs out), `cipher` (write a secret message by shifting letters in the Hebrew alphabet, and read one with the right shift).

To give another knowledge course enrichment, set `unit` on its lessons, as `unit(...)` does in `cs-extra.ts`. The screens need no change.

When the last draft is written in both files, the course is complete. Tell Guy, so he can enroll Ayala if he has not yet.

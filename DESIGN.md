# t-minus website: DESIGN.md

The design system for the t-minus website. Read this before changing a page, and change this file when you change the system.

## 1. Idea

**The page behaves like a launch status poll.** Before a launch, every system answers Go or Hold, and one Hold stops the clock. t-minus does the same for an app, so the site borrows the language and objects of a launch pad: a countdown clock, a status board, a poll, a hold, the black and white roll markings painted on rockets.

Spend boldness in one place. On the home page that is the before-and-after example cards, dark board panels with the roll pattern on top. On the docs page it is the status board. Everything else is quiet, left aligned and disciplined.

**The home page answers three questions and stops** (2026-12-11, after a friend said the old one held too much): what is this, what does it do for me, how do I start. It has, in order: the title and one-paragraph answer with three facts (for, you get, costs), what it looks for (six areas), three real before-and-after examples, how it works in three steps with the report image, two benchmark numbers with their caveat, install, four questions, credits. Everything else (modes, the status board, the sample report sheet, the full FAQ, every benchmark table) lives in the docs and is linked from the home page. Before adding a section to the home page, ask whether a newcomer needs it to decide to install; if not, it goes in the docs.

## 2. The mark

t-minus already has a mark: the listing icon in the repository, `plugins/t-minus/.claude-plugin/icon.png` (1024 x 1024). The site uses it as-is, redrawn as SVG with the same geometry:

- A square tile in **Pad night** `#0e1116`.
- A capital **T** and a **minus** in **Signal white** `#f4f1ea`, reading "T-" as in "T-minus 10".
- A rounded **orange bar** in **Gantry orange** `#ff5a1f` underneath: the countdown line.

Geometry on the 1024 grid: T bar 249 to 491 by 280 to 338, stem 337 to 404 down to 622, minus 527 to 779 by 448 to 502, orange bar 269 to 755 by 714 to 760 with radius 23.

Rules:
- Always show the mark on its dark tile, in both themes. Don't recolor it, outline it, stretch it or put effects on it.
- Minimum size 24 px. In the header it's 30 px with a 6 px radius; the favicon uses a 180 radius on the 1024 grid.
- The word "t-minus" is set in lower case next to the mark, in Archivo 800 at full width (125%).

## 3. Color

Colors come from the mark and the launch pad. Light theme is pale pad concrete; dark theme is the same pad at night. The status board is always dark, in both themes, so it matches the mark's tile.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` Pad concrete | `#e3e4df` | `#101317` | Page background |
| `--bg-2` Wet concrete | `#d6d8d1` | `#171b20` | Alternate bands |
| `--paper` | `#f6f6f2` | `#1b2026` | Report sheet, command lines, picker |
| `--ink` Graphite | `#18202b` | `#e9eae5` | Text, primary button |
| `--muted` | `#454d59` | `#a9afb7` | Secondary text |
| `--line` | `#aeb2a9` | `#343a43` | Hairlines and decorative borders only |
| `--orange` Gantry orange | `#ff5a1f` | `#ff5a1f` | Graphics only: the mark, the clock's T, hold dots, the picked mode's edge |
| `--orange-ink` | `#a33200` | `#ff8a52` | Orange as text: holds, "Before" labels, cost lines |
| `--go` Signal green | `#0f6436` | `#5fd394` | Go, "After" labels |
| `--board` Pad night | `#0e1116` | `#0e1116` | Status board |
| `--board-ink` Signal white | `#f4f1ea` | `#f4f1ea` | Text on the board |
| `--board-edge` Pad edge | transparent | `#3d4551` | 1 px edge on the board and the mark at night, so they don't melt into the dark page |
| `--focus` | `#0b4fd6` | `#8cb4ff` | Focus ring |

Measured contrast (WCAG 2.2 AA needs 4.5:1 for text, 3:1 for large text and UI parts):

| Pair | Ratio |
|---|---|
| ink on bg, light / dark | 12.83 / 15.40 |
| muted on bg, light / dark | 6.68 / 8.43 |
| muted on bg-2, light / dark | 5.94 / 7.83 |
| orange-ink on bg, light / dark | 5.45 / 7.99 |
| orange-ink on bg-2, light / dark | 4.85 / 7.42 |
| go on bg, light / dark | 5.67 / 9.96 |
| board-ink on board | 16.77 |
| board-muted on board | 8.46 |
| gantry orange on board | 6.06 |
| focus ring on bg, light / dark | 5.29 / 8.95 |
| gantry orange on light bg | 2.44, so never for text on the page |

Rules:
- Gantry orange means **hold or attention**, like the countdown line in the mark. It is not a hover color for buttons and never decoration. Never use it for text on a light background (use `--orange-ink`). Every orange status also has a text label, so color is never the only signal.
- Green means **Go** and nothing else.
- Color is never the only signal: every status also has a word (Go, Hold, Owner, Before, After) and a dot.
- `light-dark()` carries both themes; a `@supports not` block gives older browsers the light theme. `data-theme="light|dark"` on the root forces a theme.

## 4. Type

One family, used across its width axis. **Archivo** (Omnibus-Type, SIL Open Font License 1.1), self-hosted as one variable file, `assets/fonts/archivo-variable.woff2` (weights 100 to 900, widths 62% to 125%, Latin, 90 KB). No Google Fonts request, so no visitor data goes to a third party.

| Role | Size | Weight | Width | Line height |
|---|---|---|---|---|
| Home title (h1) | clamp(44px, 8.4vw, 112px) | 800 | 125% | 0.94 |
| Section title (h2) | clamp(32px, 4.4vw, 52px) | 800 | 118% | 1.05 |
| Item title (h3) | 21px | 800 | 108% | 1.2 |
| Lede | clamp(19px, 1.9vw, 23px) | 400 | 100% | 1.45 |
| Body | 17px (16px under 600px) | 400 | 100% | 1.6 |
| Small | 15px | 400 | 100% | 1.6 |
| Clock and benchmark figures | up to 120px | 700 | 62% | 0.9, tabular numbers |
| Code | 14 to 15px | system monospace | | 1.6 |

Rules:
- Expanded width for titles, condensed width for the clock and big numbers, normal width for reading.
- Sentence case everywhere. No all-caps labels, no tracked-out eyebrows, no single word picked out in a different color or style inside a title.
- Line length under 70 characters (`max-width: 68ch` on paragraphs).
- Code uses the system monospace stack, so it costs no download.

## 5. Space and layout

- Content width 1240 px, centered, with a side gutter of `max(5vw, 18px)`.
- Bands are full width with vertical padding `clamp(48px, 7vw, 104px)` and a hairline on top. Alternate bands use `--bg-2`.
- Everything is **left aligned**. Nothing is centered except inside buttons.
- Grids collapse to one column under 760 or 900 px. Every grid track is `minmax(0, 1fr)` so nothing widens a 360 px screen.
- Radius: 4 px for controls and sheets, 6 px for the board and picker, 999 px only for chips. Not the same radius on everything.
- Shadows: only the board, the report sheet and the example images, one soft shadow each, to lift the "objects" off the pad.

## 6. Components

**Buttons.** Primary: solid ink with background-colored text. Secondary (ghost): ink outline. On devices that hover, the primary inverts to paper with an ink outline and the ghost fills with ink. Touch screens get no hover color, so a tap never leaves a button stuck in its hover look. Pressed moves the button down 1 px. 48 px tall.

**Status board** (docs page, Benchmarks). Dark panel with the roll pattern along the top edge. Left: the clock, `T-10:00` in condensed figures with an orange T, a label for the built-in hold, and the verdict. Right: the poll table, one row per system with Found, Fixed and a status. Statuses: Go (green dot), Owner (grey dot, left for the owner on purpose), Hold (orange dot). Numbers come only from a real benchmark write-up.

**Command line.** Paper box with the command in a `pre` and a Copy button on the right. The button is hidden without JavaScript, and falls back to "Select it" where the clipboard is blocked.

**Phase row.** A large expanded letter (A to H, the phases' real names in SKILL.md), the title and text, and the checklist files in small code chips. The red-team phase letter is in `--orange-ink`.

**Mode table.** Grouped by when you'd use it (before launch, before each deploy, look don't touch, after a review). Command, the question it answers, what it covers. Under 600 px each row stacks. The mode picker highlights a row with an orange left edge and a light orange tint.

**Report sheet.** A paper sheet with the file name in monospace, a summary table, a rotated No-Go stamp in `--orange-ink`, and a source line under it.

**Example image** (home page). A WebP picture drawn from real benchmark data: the request and response lines are copied word for word from a scoring transcript, the report image is a shortened real report. Each has a wide version and a narrow stacked version for screens under 700 px (a `picture` with a `source`), `width` and `height` set so nothing jumps, a caption that says the result in one line, and alt text that says everything the image says. Indonesian pages use Indonesian versions of the cards; the report image stays English because the report is. Never draw an example from numbers that no run produced.

**Language switch.** A bordered link in the header, outside the phone menu so it's always one tap away: "Bahasa Indonesia" on English pages ("Indonesia" under 480 px), "English" on Indonesian pages. It links to the same page in the other language, with `hreflang` and `lang` on the link. Every page pair also has `rel="alternate"` hreflang links (en, id, x-default) and its own canonical address.

**Code pair** (field guide and docs). Two panels: "Before" with an orange dot and orange highlight marks on the broken lines, "After" with a green dot and green marks. The After panel has a Copy button.

**Version tag.** A small outlined tag in `--orange-ink` with a version and its state: "new in 3.0" for released features, "3.1, in development" for unreleased ones. Every unreleased feature carries one. (The CSS class is still `.next-tag`.)

**Caveat.** A 4 px orange left rule beside text that limits a claim.

**FAQ.** Native `details` and `summary`, a plus that turns into a minus. Works without JavaScript.

## 7. Motion

One orchestrated moment: the poll on the docs page's status board. Rows light up one by one, each status appears as its row is polled, then the verdict appears. It's pure CSS with `animation-delay`, so it needs no script, and the final state is the default. Under `prefers-reduced-motion: reduce` there is no animation at all. A "Replay the poll" button appears only when motion is allowed.

No scroll reveals, no hover fades on cards, no parallax.

## 8. Voice

- Plain, active, specific. Say what happens: "Install t-minus", "Copy", "Replay the poll".
- Every number is real and has a source next to it. No invented quotes, user counts, testimonials or logos.
- Say the limits in the same place as the claim: self-tests, one run, one model.
- Unreleased work is always labelled with its version and "in development" or "built, not released". Released work can carry "new in X.Y" while it is the newest release.
- No personal details: the only identity is the GitHub name VikDevarStudio.
- Indonesian pages use "kamu", short sentences and everyday words. Keep established English tech words (branch, commit, request, deploy, plugin) and every command, file name, mode name and status word (Go, No-Go, Fixed, Open) exactly as in English, because that's what the tool prints.

## 9. Accessibility (WCAG 2.2 AA)

- Skip link, one `h1` per page, landmarks (`header`, `nav`, `main`, `footer`), headings in order.
- Visible 3 px focus ring on everything; 44 px targets for main controls, at least 24 px everywhere.
- Tables have captions or labelled regions and `scope` on headers. Wide tables scroll inside a focusable region.
- Decorative SVGs are `aria-hidden`. Command boxes wrap instead of scrolling, so nothing is hidden on a phone. Code samples and wide tables that do scroll sideways are focusable, so keyboard users can scroll them.
- Status words never rely on color; forced-colors mode keeps the dots visible.

## 10. Security and performance

- Static files only: HTML, one CSS file, one small JS file, one font. No framework, no CDN, no trackers, no cookies.
- Content Security Policy in a meta tag: `default-src 'self'`, `script-src 'self'`, `style-src 'self'`, no inline script or style attributes (the JSON-LD block is data, not script), `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`.
- `referrer` set to `strict-origin-when-cross-origin`.
- Everything works without JavaScript: copy buttons and the poll replay are the only things that need it, and they're hidden until it runs. The script reads the page's `lang` to pick English or Indonesian words.

## 12. Two languages

- English pages are at the root (`index.html`, `docs.html`, `guide.html`); Indonesian pages are the same file names under `id/`. Section ids are the same in both, so `docs.html#benchmarks` works in either.
- The header, footer and hreflang links are shared. Change them in one place and apply them to all seven pages the same way, so the two languages never drift.
- The 404 page is English with one Indonesian line and a link to the Indonesian home page, since GitHub Pages serves one 404 page.
- When an English page changes, change its Indonesian page in the same commit.

## 11. Do and don't

| Do | Don't |
|---|---|
| Use the real mark on its dark tile | Draw a new logo or a rocket emoji |
| Use orange for holds and pointers | Use orange as decoration or for text on light grounds |
| Number things only when they're a sequence (phases A to H, method steps) | Put 01 / 02 / 03 on things that aren't steps |
| Show real benchmark figures with their source | Round up, extrapolate or invent a stat |
| Keep one motion moment | Add fade-ins to every section |
| Left align | Center long text |
| Label every unreleased feature | Present 3.0 work as shipped |

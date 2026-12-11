# t-minus website

The website for [t-minus](https://github.com/VikDevarStudio/t-minus), in English and Indonesian: a short home page, a full documentation page and a field guide with twelve before-and-after lessons. Plain HTML, one CSS file, one small JavaScript file and a self-hosted font. No build step, no framework, no trackers, and every page works without JavaScript.

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | Home page: what t-minus is, who it's for, what it looks for, three real before-and-after examples, three steps, two benchmark numbers, install, four questions, credits |
| `docs.html` | Documentation for 3.2.0: install, all twenty-nine modes and their arguments, what each checklist covers, stack packs, reading the report with a sample, proof statuses and the verdict, the fix/verify workflow, live checks, red-team, CI, safety rules, what's new in 2.1, 3.0 and 3.2, benchmarks with the area-by-area status board, questions, contributing, limits |
| `guide.html` | Field guide: twelve launch problems, each with broken code, fixed code and how t-minus proves the fix |
| `id/` | The same three pages in Indonesian (`id/index.html`, `id/docs.html`, `id/guide.html`) |
| `404.html` | Page-not-found page. GitHub Pages uses it automatically |
| `DESIGN.md` | The design system: the mark, colors with measured contrast, type, layout, components, motion, accessibility and security rules |
| `assets/site.css` | All styles, light and dark |
| `assets/site.js` | Copy buttons, the poll replay and the phone menu, in English or Indonesian. Optional: the site works without it |
| `assets/fonts/` | Archivo variable font and its license (SIL Open Font License 1.1) |
| `assets/img/` | Favicon, touch icon, the link-preview image, and `examples/` with the before-and-after images (WebP, from the 2.1.0 benchmark transcripts) |
| `robots.txt`, `sitemap.xml` | For search engines |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `.gitattributes` | Keeps line endings and binary files right on Windows |
| `_headers` | Optional security headers for Netlify or Cloudflare Pages. GitHub Pages ignores it |

## Preview it on your computer

In PowerShell, from the folder that holds `t-minus-site`:

```powershell
cd t-minus-site
python -m http.server 8000
```

Then open http://localhost:8000/ in your browser. Press Ctrl+C in PowerShell to stop it. The 404 page's links start with `/`, so they work at the root of the local server and of the live site.

## Put it on GitHub Pages

The site lives at the custom domain **https://t-minus.dev/**, which every page uses for its link previews and canonical address. The `CNAME` file in this folder tells GitHub Pages to serve the site on that domain.

1. On github.com, create a new **public** repository named `t-minus-site` under VikDevarStudio. Leave "Add a README", .gitignore and license unticked, so the repository starts empty.

2. Check that Git will commit with your GitHub noreply address, not a personal one:

   ```powershell
   git config user.email
   ```

   If it shows a personal address, set the noreply one GitHub gives you under Settings > Emails (it ends in `@users.noreply.github.com`).

3. In PowerShell, from the `t-minus-site` folder:

   ```powershell
   git init
   git add .
   git commit -m "Add the t-minus website"
   git branch -M main
   git remote add origin https://github.com/VikDevarStudio/t-minus-site.git
   git push -u origin main
   ```

4. On github.com, open the repository, then **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then **Save**.

5. Still in **Settings > Pages**, under "Custom domain", enter `t-minus.dev` and **Save**. The domain's DNS must point at GitHub Pages first (A and AAAA records for the apex domain, from GitHub's "Managing a custom domain" page). Once the DNS check passes, tick **Enforce HTTPS** when it's offered. The site is live at https://t-minus.dev/.

6. Optional: add the site's address to the t-minus repository's "About" box on GitHub, so people find it from the repo.

### Updating it later

```powershell
git add .
git commit -m "Describe what changed"
git push
```

GitHub Pages republishes within a minute or two.

### Line endings on Windows

`.gitattributes` stores text files with LF endings and marks the font and images as binary, so `core.autocrlf` can't damage them. Git may print "LF will be replaced by CRLF" warnings on `git add`; they're harmless.

## Hosting somewhere else

If the address changes (another domain or another host), find and replace `https://t-minus.dev` with the new address in these files, and update or delete `CNAME`. VS Code's "Replace in Files" (Ctrl+Shift+H) does all of them at once:

- `index.html`, `docs.html`, `guide.html`: the canonical link, `og:url`, `og:image` and, in `index.html`, the structured data block
- `sitemap.xml` and `robots.txt`

The 404 page's links start with `/`, which is right at the root of a domain. If the site ever moves under a path (for example `user.github.io/t-minus-site/`), put that path in front of each `/` link in `404.html`.

On t-minus.dev the site is at the domain root, so search engines read `robots.txt` and find the sitemap from it. You can also add https://t-minus.dev/sitemap.xml in Google Search Console.

## Before you change things

- Keep the numbers real. Runs 1 to 3 come from the write-ups in the t-minus repository (`examples/`). The 2.1.0 and 3.0.0 runs (runs 4 and 5, the three repeat runs, OWASP Juice Shop on 2.1.0 and 3.0.0, and RuangKos) come from write-ups that aren't in the repository yet, so the home page says so and links `benchmarks/MISSES.md` instead. When one of those write-ups is added to the repository, link it from the benchmarks section. When a new benchmark lands, update the numbers from its write-up, not from memory.
- 2.1.0, 3.0.0 and 3.2.0 are released (tags `v2.1.0`, `v3.0.0` and `v3.2.0`). 3.1.0 was never published on its own: 3.1 and 3.2 ship together as 3.2.0, the current release. Features that aren't released yet are labelled with their version and "in development" or "built, not released". Change a label only when the version is pushed.
- Scripts and styles must stay in their files: the pages' Content-Security-Policy blocks inline scripts and inline styles.
- Read `DESIGN.md` before adding a section or a color.

## How it was checked

- axe-core 4.14.1 in headless Chromium: 0 accessibility violations on all four pages, light and dark, at 1440, 390 and 360 px wide.
- 0 console errors with the real Content-Security-Policy, no sideways scrolling at 320 px or 200% zoom, and every page readable without JavaScript.
- An audit with t-minus 2.0.0 in ux mode found 11 problems and all 11 were fixed. The report is kept outside this folder, so it isn't published.
- 3.0.0 update (2026-12-11): no real browser was available, so the round was smaller. axe-core 4.14.1 in jsdom (colour contrast off, since jsdom has no layout): 0 violations on all four pages. site.js ran in jsdom with 0 errors and the new picker chips work. Every link into the t-minus repository was checked against the v3.0.0 files, and the other GitHub repositories with git. Not re-checked this round: colour contrast, the 320 px and 200% zoom test, console errors under the real CSP, and links outside GitHub. New content reuses existing classes, and the CSP and inline-style rules are unchanged.
- 3.2.0 update (2026-12-11): version numbers, the 13 new modes on the home page and in the docs, and the new 3.2 sections. Facts come from the t-minus 3.2.0 README, CHANGELOG, command files and `benchmarks/MISSES.md`. Checked with a Python HTML parser (tags balance, one h1 per page, no skipped heading levels) and every link into the t-minus repository against the 3.2.0 files. No browser or axe-core run this round. New content reuses existing classes, and the CSP, `_headers` and inline-style rules are unchanged.
- Real-engine round (2026-12-11): WebKitGTK 2.52.6, the engine Safari is built on, over HTTPS with the real CSP, light and dark, at 1280 px, 320 px and 200% zoom. Chromium and Firefox couldn't be downloaded in that environment, so they weren't re-checked. Found and fixed: the local preview above loaded with no styles in WebKit (the CSP's `upgrade-insecure-requests` sent the CSS, script and font requests to https://localhost), the launch poll's Poll column was cut off at 320 px, page headings ran off the screen at 200% zoom, and three `aria-label`s sat on elements that don't support them. After the fixes: axe-core 4.14.1 found 0 violations on all 24 page views, every text colour meets WCAG AA in both themes, no sideways scrolling, 0 console errors, keyboard-only use works (skip link, mode picker, copy buttons, FAQ), and the accessibility tree a screen reader gets has one h1 per page, no skipped heading levels and no unnamed controls. Outside links weren't checked (the network there blocked those hosts).
- Self-score round (2026-12-11), after t-minus scored its own site: a collapsible phone menu (a button with `aria-expanded`, closes on Escape, on a link or outside it, full menu with JavaScript off), the benchmark tables as stacked cards under 600 px, inline links with a 24 px tall hit area, every benchmark number labelled with its version and date plus what 3.x was re-tested on, and the home page shortened by moving the run phases, the full mode tables and the full benchmarks into `docs.html`. Checked in WebKitGTK 2.52 at 375 and 1280 px, light and dark, 200% zoom and JavaScript off, with axe-core 4.11.0 in the same browser. The site moved to https://t-minus.dev/ (`CNAME`). Chromium and Firefox weren't available, so they weren't re-checked.

## Credits and licenses

- t-minus is by [VikDevarStudio](https://github.com/VikDevarStudio), MIT license.
- [Archivo](https://github.com/Omnibus-Type/Archivo) by Omnibus-Type, SIL Open Font License 1.1, self-hosted from the [Fontsource](https://fontsource.org/fonts/archivo) package. The license is in `assets/fonts/OFL-Archivo.txt`.
- GitHub mark from [Primer Octicons](https://github.com/primer/octicons), MIT.
- [OWASP Juice Shop](https://github.com/juice-shop/juice-shop) by the OWASP Juice Shop contributors, MIT. The home page reports a t-minus benchmark run against a local copy. t-minus is not affiliated with OWASP.
- The t-minus logo, status board and all other graphics are drawn for this site. No icon set, image library or JavaScript library is used.
- The site has no LICENSE file of its own yet. If you want it under MIT like t-minus, copy t-minus's `LICENSE` into this folder.

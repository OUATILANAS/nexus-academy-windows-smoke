# NEXUS Academy — Redesign Spec (for Codex)

Site: https://nexus-build-academy.vercel.app/
Routes today: `#/lesson/:n` (1–40), `#/curriculum`, `#/files`. Root `/` redirects to `#/lesson/1`.
Stack note: keep the existing framework, build setup, hash routing and data files. This is a **visual + information-architecture redesign**, not a rewrite.

---

## 0. Hard constraints (do NOT break)

- Keep every existing route working (`#/lesson/1`…`#/lesson/40`, `#/curriculum`, `#/files`). New routes are additive.
- Keep the localStorage key `nexus-academy-progress-v1` and its data shape. Progress import/export and build notes must keep working.
- Keep all download URLs (`downloads/*.zip`, `downloads/NEXUS_AI_Step_by_Step_Illustrated.pdf#page=N`) unchanged.
- Keep the existing a11y features: skip link, `:focus-visible` styles, `prefers-reduced-motion`, print stylesheet, light/dark theme via `:root[data-theme]`.
- Keep all lesson content (steps, expected results, challenge checks, quiz, files). Only restructure how it is shown and tighten UI copy (section 7).

---

## 1. Audit — what's wrong today

### Information architecture
1. **No front door.** `/` drops a first-time visitor straight into "Lesson 01 — Choose the correct source layout". There's no pitch, no "what you'll build", no screenshot of the end result. The best intro content ("Your workspace. Built by you." + app screenshot) is hidden on `#/curriculum`.
2. **Three competing columns on lesson pages.** Left nav (266px) + content card (~800px) + right "checkpoint" rail (265px). The right rail mostly **duplicates** the main column:
   - "Open the challenge" = the Challenge tab
   - "Files for this lesson / Download 3 files" = the Code & files tab
   - "Illustrated guide · page 5" = the "PDF p. 5" chip
   - "Mark lesson complete" sits at the bottom of the rail, below the fold, disabled, with no hint of what unlocks it.
3. **Tabs hide the learning flow.** Lessons are linear (get files → do steps → compare result → verify), but they're split into 4 tabs. The Instructions text then says "Open Code & files…", "open Expected result…", "Then open Challenge…" — the user has to hop between tabs. Also the Expected-result block appears **inside** the Instructions tab as well as in its own tab → duplicated content.
4. **Too many CTAs, no clear primary one.** On lesson 1 there are 7 calls to action: Download the complete project, Download 3 files, Get the complete source pack, Open the challenge, Check my result in the challenge, Mark lesson complete, PDF p. 5.
5. **40-lesson sidebar is a flat wall.** Module headings exist ("Start building", "The living interface"…) but lessons have no status (done / current / not started), no type marker (Web foundation vs Extension lab vs Reference), and no per-module progress.
6. **Curriculum page = 40 identical rows.** Every row reads "5 checkpoints · N files · PDF page N" + a pill. No module summary, no time estimate, no progress, and the "Web foundation / Extension lab / Reference" pills all look nearly the same, though they mean very different things to the learner (core path vs optional).
7. **Files page = flat list of 381 files.** Each row repeats the filename as both title and path, and "View code / Download" are tiny text links. There's no folder grouping or preview pane.

### Visual design
8. **Generic look.** Manrope + indigo `#484eab` on lavender-grey `#f6f7fc` reads like a default SaaS template, not a hands-on build course. Low contrast between surfaces (`--bg #f6f7fc`, `--rail #f0f2f9`, `--paper #fff`) makes the layout look washed out.
9. **Type scale is fragmented and too small.** 10 different font sizes in use (11.5, 12, 12.5, 12.8, 13, 14, 15, 16, 20.8, 33.6px). ~80 text elements are ≤12.8px (meta rows, sidebar, file paths, rail copy). H1 at 33.6px is weak next to so much small grey text.
10. **Muted grey everywhere.** Body copy, lede, meta and helper text all use `--muted #58627b`, so nothing stands out.
11. **Mobile tabs wrap into a 2×2 grid** ("Instructions | Expected result / Code & files 3 | Challenge"), which looks broken. The header is crowded (menu, logo, search, theme, "All files").

### Copy / micro-UX
12. "Download the complete project **using the button below**" — the button is **above** the step.
13. Disclaimers repeat 4+ times on one page ("Completion is self-reported…", "These checks are not automatic terminal grading", "An image is a reference, not automatic grading", "Completing a lesson is a self-check, not a certificate…"). Say it once.
14. The logo's accessible name reads "nnexus academy" (the "n" mark + the "nexus" wordmark run together). Give the mark `aria-hidden="true"` and the link `aria-label="NEXUS Academy home"`.
15. The "⌘K" hint is Mac-only. Show `Ctrl K` on Windows/Linux.
16. The header repeats the tagline "Build your own AI workspace", which also appears in the sidebar ("From source to your own workspace") and on the overview page.

### Keep (these work well)
- Hash routes, skip link, focus styles, reduced motion, dark mode, print CSS
- Progress export and "always unlocked" next lesson
- Challenge checklist + quiz with retry and hint
- The "Expected result" code block with a Copy button

---

## 2. Design direction — "Lab notebook"

The course is about **building a real thing and checking your work**. The UI should feel like a precise engineering notebook: warm paper, strong ink, monospace for anything technical, and one confident accent. It should be calm, dense with information, and clearly ordered.

Principles:
1. **One column of truth.** Each lesson is one scrolling page in the order you do the work.
2. **One primary action per screen.** Everything else is secondary or tertiary.
3. **Status is always visible:** where you are, what's done, and what's optional.
4. **Monospace means "this is real".** File names, paths, ports, commands and lesson numbers are set in mono.

---

## 3. Design tokens (replace `:root` vars)

```css
:root {
  /* Surfaces */
  --bg:          #f7f5f0;   /* warm paper */
  --surface:     #ffffff;
  --surface-2:   #efece5;   /* sidebar, code headers, wells */
  --line:        #e2ddd2;
  --line-strong: #cfc8b9;

  /* Ink */
  --ink:         #16181d;
  --ink-2:       #3d424d;   /* body copy */
  --muted:       #6b7080;   /* meta only, never body */

  /* Accent (single brand colour) */
  --accent:      #3b3fd8;   /* electric indigo, more saturated than today */
  --accent-ink:  #ffffff;
  --accent-soft: #e8e8fd;

  /* Semantic: lesson types and states */
  --core:        #3b3fd8;  --core-soft: #e8e8fd;   /* Web foundation = core path */
  --lab:         #b4570f;  --lab-soft:  #fbeee2;   /* Extension lab = optional */
  --ref:         #5b6270;  --ref-soft:  #eceef1;   /* Reference */
  --done:        #13795b;  --done-soft: #e3f4ec;
  --warn:        #8a5a00;  --warn-soft: #fdf3dc;

  /* Code */
  --code-bg:     #14161c;
  --code-ink:    #e9ebf2;
  --code-line:   #262a35;

  /* Type */
  --font-sans: "Geist", "Inter", system-ui, sans-serif;
  --font-mono: "Geist Mono", "JetBrains Mono", ui-monospace, monospace;

  /* Radius / shadow / motion */
  --r-sm: 6px; --r-md: 10px; --r-lg: 14px;
  --shadow-1: 0 1px 0 rgba(22,24,29,.04), 0 1px 3px rgba(22,24,29,.06);
  --shadow-2: 0 12px 32px rgba(22,24,29,.12);
  --ease: cubic-bezier(.2,.7,.2,1);
}

:root[data-theme="dark"] {
  --bg: #0f1013; --surface: #16181d; --surface-2: #1c1f26;
  --line: #2a2e38; --line-strong: #3a3f4c;
  --ink: #f1f2f5; --ink-2: #c9ccd5; --muted: #9096a5;
  --accent: #8d90ff; --accent-ink: #0f1013; --accent-soft: #23254a;
  --core: #8d90ff; --core-soft: #23254a;
  --lab: #f0a565;  --lab-soft: #3a2615;
  --ref: #a3a9b6;  --ref-soft: #23262d;
  --done: #5fd3a6; --done-soft: #133328;
  --warn: #f2c25b; --warn-soft: #33290f;
  --code-bg: #0a0b0e; --code-line: #1e2129;
}
```

Self-host Geist and Geist Mono (woff2, `font-display: swap`). Both are free (OFL).

### Type scale (only these sizes)

| Token | Size / line-height | Weight | Use |
|---|---|---|---|
| `display` | 48 / 52 (clamp 34→48) | 650, tracking −0.02em | Home hero, page titles |
| `h1` | 36 / 42 (clamp 28→36) | 650, −0.015em | Lesson title |
| `h2` | 22 / 30 | 600 | Lesson sections |
| `h3` | 17 / 26 | 600 | Sub-sections, card titles |
| `body` | 16.5 / 28 | 400, colour `--ink-2` | Prose |
| `ui` | 14 / 20 | 500 | Buttons, nav, tabs |
| `meta` | 13 / 18 | 500, **mono** | Lesson numbers, file sizes, paths, ports |
| `eyebrow` | 12 / 16 | 600, mono, uppercase, +0.06em | Section labels |

Nothing smaller than 12px. Prose max width: **68ch**.

### Spacing
4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Sections inside a lesson are 64px apart. Cards use 24px padding (20px on mobile).

---

## 4. Global layout & shell

### Header (64px, sticky, `--surface` with bottom `--line`)
- Left: logo mark (24px square, `--accent`, white "n") + wordmark **"NEXUS Academy"** (Geist 600, 15px). Remove the header tagline.
- Center (desktop ≥1024px): search trigger, 360px wide: magnifier + "Search lessons, files, commands" + kbd hint (`⌘K` on Mac, `Ctrl K` elsewhere; detect via `navigator.platform`/`userAgentData`).
- Right: **progress pill** `12 / 40` with a mini ring (links to `#/curriculum`), "Files" link, theme toggle (icon button, 40×40).
- Mobile (<768px): menu button, mark only, search icon, progress ring. Move theme toggle and Files link into the drawer.

### Sidebar (desktop ≥1024px, 288px, `--surface-2`, sticky, scrolls on its own)
- Top: "Course overview" and "Files & resources" as nav items with icons.
- **Module accordion** (6 modules, matching the existing section headings):
  ```
  ▾ 01 Start building                       3/8
      ●  01  Choose the correct source layout
      ◐  02  Build and run the web foundation   ← current (accent bar left + bg)
      ○  03  Database models and migrations
  ▸ 02 The living interface                 0/5
  ```
  - Status glyphs: `○` not started, `◐` in progress (≥1 checkpoint ticked), `●` done (`--done`). Use SVG icons, not text glyphs.
  - Lesson numbers in `meta` mono.
  - **Type marker**: Extension lab lessons get a small `LAB` tag (`--lab` text on `--lab-soft`). Reference lessons get `REF`. Web foundation lessons get no tag (the default/core path).
  - Only the module that holds the current lesson opens by default.
- Bottom (sticky inside sidebar): "Export progress" ghost button.
- 1024–1279px: sidebar collapses to a 64px icon rail; it expands on hover/focus or via a toggle.
- <1024px: off-canvas drawer opened from the header menu button. Trap focus inside it and close it on Esc.

### Main
- Content column max **760px**, centred in the remaining space, 48px top padding.
- **No right rail.** Replace it with the in-page section nav (see 5.2), which appears only at ≥1440px as a 200px sticky TOC in the right gutter.

---

## 5. Page designs

### 5.1 New home page — `#/` (replaces the redirect)

If the user has progress, show a "Continue" banner at the top. Otherwise show the hero first.

1. **Hero** (two columns on desktop, stacked on mobile)
   - Eyebrow: `40 LESSONS · 201 CHECKPOINTS · FREE`
   - Display: **"Build your own AI workspace — and prove it works."**
   - Lede (body, 2 lines): "A step-by-step build course: real Flutter + FastAPI source, exact commands, and a self-check at every step."
   - Primary: **Start lesson 1** (or **Continue: Lesson 07 →** when progress exists). Secondary: **Download source (9.5 MB)**. Tertiary text link: "Read the illustrated guide (PDF)".
   - Right: the existing app screenshot, made **large** (≥560px wide) in a browser-chrome frame with `--shadow-2`, slightly rotated (−1°, none when reduced motion is on).
2. **How it works**: 3 cards in a row, with mono step numbers:
   `01 Get the exact files` · `02 Build it locally` · `03 Verify with checkpoints`.
3. **What you'll build**: 6 module cards in a 3×2 grid (1 column on mobile). Each card has the module number and name, lesson count, a one-line outcome, a mini progress bar, and a count like "5 core · 3 lab".
4. **Core path vs Extension labs**: one short explainer with the two tag styles side by side. This is where the "labs are future/extension work" message lives, said once.
5. **Honest note** (single `--warn-soft` callout): "Progress is self-reported and saved in this browser. Nothing on your computer is inspected." Include an Export link.
6. Footer: course links, PDF, source pack, GitHub/contact if available, theme toggle.

### 5.2 Lesson page — `#/lesson/:n` (biggest change)

**Remove the 4 tabs.** Render one scrolling page with numbered sections in the order the work is done.

```
Breadcrumb:  Course / 01 Start building / Lesson 02          [PDF p.8 ↗]

[CORE] Lesson 02 of 40 · ~25 min · 5 checkpoints        (meta, mono)
Build and run the web foundation                         (h1)
Two terminals. One real workspace. Run the Flutter       (lede, 2 lines)
interface and FastAPI backend, then verify your first saved task.

┌ GOAL ───────────────────────────────────────────────┐   (accent-soft card)
│ Create a task named "Academy checkpoint", reload,   │
│ complete it, then save a deterministic answer.      │
│ ▓▓▓▓░░░░░  2 of 5 checkpoints                       │
└─────────────────────────────────────────────────────┘

[ 1 Files ][ 2 Steps ][ 3 Expected result ][ 4 Verify ]  ← sticky section chips
                                                           (scroll-spy, sticks under header)
§1 Get the files
   Compact file table: name (mono) · size · [View] [↓]
   One primary button: "Download lesson files (7)"
   Secondary link: "Need the full project? Download source pack (9.5 MB)"

§2 Steps
   Numbered step cards. Each card has a title, a short instruction,
   inline code/command blocks with Copy, and an optional "Why?" disclosure.
   Each step that maps to a guide checkpoint has a checkbox on its right:
   ticking it updates the Goal card progress.
   "New to these words?" → glossary popover, not an inline <details> above the steps.
   "Read the full technical guide" → collapsible at the end of §2.

§3 Expected result
   Code/output block (keep the current dark block + Copy).
   "What should work now" as a ✓ list.
   "Common mistakes" as a collapsible warn callout.

§4 Verify
   Challenge checks (larger 20px checkboxes, full-row click target).
   Knowledge question as radio cards → "Check answer". Keep retry + hint.
   Build notes textarea (autosaves; "Saved in this browser" shown as meta).

┌ COMPLETION BAR ─────────────────────────────────────┐  sticky to bottom of the viewport
│ ◐ 3 of 5 checkpoints · 2 of 3 checks · quiz ✓       │  once §4 enters the viewport, and
│                         [ Mark lesson complete ]    │  always on mobile
└─────────────────────────────────────────────────────┘
The button is disabled until requirements are met, with a tooltip/inline text naming what's missing.
After completion, the bar becomes "✓ Completed · Next: Lesson 03 →" (primary).

Footer nav: ← Previous lesson    Next lesson →  (large cards, show titles)
```

Rules:
- Show the self-report disclaimer **once**, as meta text inside the completion bar ("Self-check · saved in this browser").
- Keep deep links working: `#/lesson/2?s=verify` (or `#/lesson/2/verify`) scrolls to the section. Map the old tab names to anchors: `instructions→steps`, `expected→expected`, `code→files`, `challenge→verify`.
- The lesson type tag next to the meta row: `CORE` (core colours), `LAB` (lab colours) with tooltip "Extension lab: optional, needs extra services", or `REF`.
- Add a rough time estimate if the data allows (e.g. checkpoints × 5 min). Otherwise omit it.

### 5.3 Course overview — `#/curriculum`

- Header: title "The build course", your overall progress ring (`12/40 lessons · 61/201 checkpoints`), and a **Continue** button.
- Filter chips: `All` · `Core path` · `Extension labs` · `Reference` · `Not started` · `Done`.
- Modules render as sections. Each has a module header (number, name, outcome line, `3/8` progress bar) and a **vertical timeline** of its lessons: status dot on the line, lesson number (mono), title, type tag, and meta `5 checkpoints · 3 files`. The whole row is a link with hover state `--surface`.
- Move the app screenshot and "Start with the exact source" block to the home page. Keep the progress export note at the bottom as one line plus a button.

### 5.4 Files — `#/files`

- Top: the source-pack card (keep) with the primary "Download source · 9.5 MB" button.
- Two-pane layout on desktop:
  - **Left (320px): folder tree** built from paths (`code_examples/`, `flutter/lib/`, `project_reference/`, …) with counts. A search box filters the tree live.
  - **Right: file preview**: path breadcrumb (mono), size, "Used in: Lesson 02, Lesson 07" links (if the mapping exists in the data), syntax-highlighted code viewer, Copy + Download.
- Mobile: tree on one screen, preview on another, with a back button.
- Rows show the filename once. The path appears as the muted mono line only when it differs from the filename.
- Keep the filters (All / Source code / Illustrations) as a segmented control.

### 5.5 Search (⌘K / Ctrl K)
- Modal command palette, 640px, `--shadow-2`. Results are grouped: **Lessons**, **Files**, **Commands/snippets**.
- Arrow keys + Enter, Esc closes, recent searches shown on open.
- Empty state: "Try 'migrations', 'port 18080', 'main.dart'".

---

## 6. Components

| Component | Spec |
|---|---|
| **Button — primary** | 44px tall (40px compact), radius `--r-md`, `--accent` bg, `--accent-ink` text, `ui` type. Hover: 6% darker. Active: translateY(1px). Disabled: 40% opacity plus a reason line. |
| **Button — secondary** | `--surface` bg, 1px `--line-strong` border, `--ink` text. |
| **Button — ghost / link** | No border. Underline on hover. Accent colour. |
| **Tag** | 22px tall, mono 11.5→**12px** uppercase, radius 999, colours by type (core/lab/ref/done). |
| **Card** | `--surface`, 1px `--line`, radius `--r-lg`, `--shadow-1`. No shadow in dark mode (use the border only). |
| **Callout** | Left 3px bar in the semantic colour plus a soft bg. Variants: info (accent), warn, done. |
| **Code block** | `--code-bg`, radius `--r-md`. Header bar shows the language/filename in mono + Copy (with "Copied ✓" state for 1.5s). 14px mono, line-height 1.6, horizontal scroll, no wrap. |
| **Inline code** | Mono 0.92em, `--surface-2` bg, 1px `--line`, radius 4px, padding 1px 5px. |
| **Checkbox row** | Full-row click target ≥44px, 20px box, checked = `--done` with a tick animation (disabled under reduced motion). |
| **Progress ring** | 20px (header) / 56px (overview), stroke 3/5px, `--done` on `--line`. |
| **Section chips (lesson)** | Horizontal, sticky at `top: 64px`, scroll-spy active state = `--ink` text + 2px bottom bar `--accent`. On mobile they scroll horizontally and never wrap. |

Focus ring everywhere: `outline: 2px solid var(--accent); outline-offset: 2px;`.

---

## 7. Copy changes (exact)

- Logo link: `aria-label="NEXUS Academy home"`, mark `aria-hidden="true"` (fixes "nnexus").
- Step 1 text: "Download the complete project **using the button above**…" Better: put the download button **inside** step 1's card, so the text can say "Download the complete project and extract the ZIP into an empty folder."
- Delete "Follow these steps on your computer. Open Code & files for the exact files and copyable commands." (Files are now §1.)
- Delete the "Check your work: open Expected result… Then open Challenge…" paragraph. The page order does this now.
- Replace the 4+ self-report disclaimers with **one** line in the completion bar: "Self-check · progress saved in this browser."
- "Next lesson · always unlocked" → "Next lesson".
- Search placeholder: "Search lessons, files, commands".
- Curriculum lede: "40 lessons from empty folder to a verified, running NEXUS workspace. Core lessons build the app. Extension labs are optional deep-dives."

---

## 8. Responsive breakpoints

| Width | Layout |
|---|---|
| ≥1440 | Sidebar 288 + content 760 + right-gutter TOC 200 |
| 1280–1439 | Sidebar 288 + content (no TOC; section chips only) |
| 1024–1279 | Icon rail 64 + content |
| 768–1023 | Drawer nav + content, 32px gutters |
| <768 | Drawer nav, 20px gutters, sticky bottom completion bar, chips scroll horizontally, h1 28px, hero stacked (screenshot below CTAs) |

Replace the current breakpoints (1600/1200/1020/760) with these.

---

## 9. Motion

- Page/route change: content fades in and moves up 8px over 180ms with `--ease`.
- Section chip active bar slides between chips (transform, 200ms).
- Checkbox tick: 160ms stroke-dash draw.
- Lesson completion: progress ring animates. Optional subtle confetti only in the completion bar, off under reduced motion.
- `prefers-reduced-motion: reduce` turns off every transform/animation and keeps only opacity changes ≤100ms.

---

## 10. Accessibility checklist

- Text contrast ≥ 4.5:1 for body/meta and ≥ 3:1 for large text and UI borders, in both themes. Check every token pair above.
- All interactive targets ≥ 44×44px on touch.
- Section chips are `<nav aria-label="Lesson sections">` with anchor links, **not** `role="tab"`.
- Sidebar accordion: `<button aria-expanded>` per module, lessons as `<a aria-current="page">` for the current one.
- Status icons have text alternatives (`<span class="sr-only">Completed</span>`).
- The completion button's disabled reason is announced (`aria-describedby`).
- The drawer and command palette trap focus, close on Esc, and return focus to the trigger.

---

## 11. Implementation order (one PR per phase)

1. **Tokens & type**: swap `:root` vars, add fonts, apply the type scale, fix the logo a11y name and ⌘K/Ctrl K. *(Visual refresh only. No structural change.)*
2. **Shell**: new header with a progress pill, module-accordion sidebar with status + type tags, new breakpoints, mobile drawer.
3. **Lesson page**: replace tabs with sections + sticky chips + completion bar. Remove the right rail. Map old tab deep links to anchors. Apply the copy changes from §7.
4. **Home page** at `#/` (stop redirecting to lesson 1). Slim down the curriculum page with filters + module timeline.
5. **Files page**: tree + preview.
6. **Search palette**: grouped results.
7. **QA pass**: run the a11y checklist (§10), test both themes and all breakpoints at 375 / 768 / 1024 / 1280 / 1440, test with reduced motion, check that print still works and progress export/import still round-trips.

### Acceptance criteria
- Lesson pages have exactly **one** primary button visible per state (Download lesson files → … → Mark complete → Next lesson).
- No content is duplicated on a lesson page (files, PDF link and challenge each appear once).
- No text below 12px. Body text is 16.5px.
- Lighthouse Accessibility ≥ 95 on `#/`, `#/lesson/1`, `#/curriculum` and `#/files`.
- Existing progress in `nexus-academy-progress-v1` shows up correctly after the redesign, with no reset.

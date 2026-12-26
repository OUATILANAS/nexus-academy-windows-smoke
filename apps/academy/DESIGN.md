---
name: "NEXUS Academy — Lab notebook"
description: "Warm paper, strong ink and a linear local-build learning flow."
colors:
  bg: "#f7f5f0"
  surface: "#fff"
  surface-2: "#efece5"
  line: "#e2ddd2"
  line-strong: "#a8a193"
  ink: "#16181d"
  ink-2: "#3d424d"
  muted: "#626776"
  accent: "#3b3fd8"
  accent-ink: "#fff"
  accent-soft: "#e8e8fd"
  core: "#3b3fd8"
  core-soft: "#e8e8fd"
  lab: "#9e4b0b"
  lab-soft: "#fbeee2"
  ref: "#5b6270"
  ref-soft: "#eceef1"
  done: "#13795b"
  done-soft: "#e3f4ec"
  warn: "#8a5a00"
  warn-soft: "#fdf3dc"
  code-bg: "#14161c"
  code-ink: "#e9ebf2"
  code-line: "#262a35"
  dark-bg: "#0f1013"
  dark-surface: "#16181d"
  dark-surface-2: "#1c1f26"
  dark-line: "#2a2e38"
  dark-line-strong: "#656c7c"
  dark-ink: "#f1f2f5"
  dark-ink-2: "#c9ccd5"
  dark-muted: "#a0a6b5"
  dark-accent: "#8d90ff"
  dark-accent-ink: "#0f1013"
  dark-accent-soft: "#23254a"
  dark-core: "#8d90ff"
  dark-core-soft: "#23254a"
  dark-lab: "#f0a565"
  dark-lab-soft: "#3a2615"
  dark-ref: "#a3a9b6"
  dark-ref-soft: "#23262d"
  dark-done: "#5fd3a6"
  dark-done-soft: "#133328"
  dark-warn: "#f2c25b"
  dark-warn-soft: "#33290f"
  dark-code-bg: "#0a0b0e"
  dark-code-line: "#1e2129"
  syntax-keyword: "#b3b5ff"
  syntax-string: "#96dec2"
  syntax-number: "#f3be81"
  syntax-comment: "#a3a9b6"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(34px, 4vw, 48px)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(28px, 3vw, 36px)"
    fontWeight: 650
    lineHeight: 1.17
    letterSpacing: "-0.015em"
  section:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "30px"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: "26px"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: "28px"
  ui:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  meta:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    lineHeight: "18px"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
  code:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "14px"
    lineHeight: 1.6
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  pill: "999px"
spacing:
  4: "4px"
  8: "8px"
  12: "12px"
  16: "16px"
  24: "24px"
  32: "32px"
  48: "48px"
  64: "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  button-ghost:
    textColor: "{colors.accent}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "8px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  filter-selected:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  goal:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.lg}"
    padding: "24px"
  module-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.lg}"
    padding: "24px"
  code-block:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.code-ink}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
  lesson-tag-lab:
    backgroundColor: "{colors.lab-soft}"
    textColor: "{colors.lab}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 8px"
    height: "22px"
---

# Design System: NEXUS Academy

## Overview

**Creative North Star: "The Lab Notebook"**

A precise engineering notebook for students reconstructing a real Flutter web and FastAPI workspace. Warm paper supports long reading, strong ink carries instructions, and electric indigo locates actions and the current position. Technical text uses a distinct monospace voice.

This is the Academy’s explicitly requested replacement system. It does not restyle the parent NEXUS AI application. All lessons and source files remain accessible; visible progress describes a student’s self-checks rather than an inspection of their computer. The user mandated self-hosted Geist and Geist Mono, supplied as real variable WOFF2 files with SIL OFL licenses.

**Key Characteristics:**
- A single ordered lesson reading flow.
- Persistent course position and local self-check status.
- Paper and ink surfaces with restrained indigo actions.
- Technical paths and commands in Geist Mono.

## Colors

The frontmatter records the implemented CSS palette, including the contrast-adjusted border, muted and lab colors; it is authoritative over illustrative values in the redesign brief. Unprefixed colors are light-theme defaults. `dark-*` entries map to the identically named custom-property overrides under `:root[data-theme="dark"]`.

### Primary

Electric Indigo locates primary actions, links, active filters, focus outlines and core-path tags. Soft Indigo carries selected and goal surfaces. Accent ink is the theme-specific foreground for solid actions.

### Secondary

Semantic Amber distinguishes optional extension labs, Slate identifies reference material, Green identifies verified/completed work, and Warning Ochre carries honest notices and retry feedback. These are state/type roles rather than competing brand accents; pair them with labels or shapes.

### Neutral

Warm Paper is the page; White is the reading/control surface; Paper Well supports the sidebar, inline code and quiet controls. Strong Ink marks headings, Secondary Ink carries prose, and Muted Ink is metadata. Line and Strong Line separate content and bound controls. Dark mode replaces these roles with ink surfaces and light type; code remains a dark surface in both modes. Syntax keyword, string, number and comment colors are fixed for that code surface.

## Typography

**Display and Body Font:** Geist, with system-ui and sans-serif fallbacks.  
**Label/Mono Font:** Geist Mono, with ui-monospace and monospace fallbacks.

Both fonts are self-hosted variable fonts (weight range 100–900) with `font-display: swap`, under `assets/fonts/`. Preserve `OFL-geist.txt` and `OFL-geistmono.txt`. No font CDN is required.

### Hierarchy

- **Display:** Home hero, fluid size and tight tracking per `typography.display`; below 1024px the implementation uses 38px, then 34px below 768px.
- **Headline:** Lesson and route titles; lesson mobile heading is 28px/34px.
- **Section / Title:** Section headings and smaller card/subsection headings use the corresponding frontmatter roles.
- **Body:** Secondary Ink prose, bounded to 68ch in reading and lede contexts.
- **UI:** Buttons, navigation and toolbar controls. The wordmark is a deliberate 15px/600 identity exception.
- **Meta / Label:** Mono measurements, lesson numbers, file sizes and tags. Metadata generally uses the meta role; compact mobile metadata and tags use the label size. Existing captions/sidebar helper prose may remain sans at 13px.
- **Code:** Exact preformatted code with tab size 4; inline code is 0.92em of its prose context.

**The Technical Voice Rule.** Use Geist Mono for source, commands, paths, ports and lesson metadata; use Geist for instructional prose and controls.

## Layout

The shell has a sticky 64px header and a fixed independently scrolling curriculum sidebar. The standard workspace is bounded to 856px including 48px side padding: a 760px reading column. Desktop top padding is 48px. Lesson sections are 64px apart; phones use 48px. The spacing vocabulary follows the four-pixel base in the frontmatter, with component-specific exceptions retained where implemented.

### Responsive behavior

- **1440px and wider:** A fixed 176px section TOC occupies the right gutter at right 24px/top 180px. The lesson workspace leaves a 240px margin for it. Keep the fixed TOC outside the animated workspace so transforms cannot capture its positioning. This is section navigation, not a duplicate action rail.
- **1280px and wider:** Full 288px sidebar; desktop search is positioned at the header’s horizontal center.
- **1024–1279px:** Sidebar rests as a 64px icon rail and expands to 288px on hover or keyboard focus; content keeps its 64px offset. Home module cards use two columns.
- **Below 1024px:** Content has no sidebar offset; menu opens a 288px drawer with scrim, focus containment, Escape dismissal and inert background content. Workspace side padding is 32px. Header search becomes an icon. The file browser uses a 280px tree beside its preview.
- **Below 768px:** Header hides the wordmark, Files link and theme button; theme is available in the drawer. Workspace side padding is 20px; home grids stack; module and goal cards use 20px padding. The file tree and preview become exclusive views with Back to files. Curriculum rows retain CORE/LAB/REF badges beneath the lesson title in a compact grid. The completion bar stacks and remains visible on lessons, with bottom content padding to prevent occlusion.

### Section anchor flow

Files → Steps → Expected result → Verify is always rendered in that order. Sticky horizontal navigation sits below the header; narrow screens scroll the navigation horizontally. Scroll spy marks current section using an underline and `aria-current`. Links use `?s=files|steps|expected|verify`; historical section aliases remain supported. Anchor offsets reserve 140px above and 200px below. Reduced-motion users receive immediate scrolling.

**The Single Flow Rule.** Keep Files → Steps → Expected result → Verify in one scrolling document; section navigation changes position, not content visibility.

## Elevation & Depth

Depth comes primarily from paper/ink surface changes and thin borders. Ordinary cards stay flat. The slight home screenshot rotation and raised browser frame give the real reconstruction target prominence; phones and reduced-motion settings remove the rotation.

### Shadow Vocabulary

- **Low:** `--shadow-1`, a subtle light-theme separation; dark mode removes it.
- **Raised:** `--shadow-2`, used by the browser frame, dialogs, toasts and expanded desktop rail. Dark mode uses a black ambient shadow.
- **Completion:** A separate subtle upward shadow marks the fixed bottom completion surface.

Route arrival uses 180ms opacity/8px translation. Ring, progress and navigation states use 180–200ms transitions with `--ease`. Reduced motion disables animations/transitions and smooth scrolling; there are no decorative continuous loops.

## Shapes

Controls and source containers use softly squared corners: small, medium and large radii are normative in frontmatter. Tags are capsules. One-pixel borders provide containment; a two-pixel accent outline offset by two pixels supplies visible keyboard focus. SVG icons are bounded at 20px with a 24-unit viewBox; status markers use 16px/20 units, and progress rings have explicit dimensions and a 40-unit viewBox. Never let a generic SVG rule stretch them across the document.

## Components

### Buttons and fields

Solid indigo is the primary action; outlined paper is secondary; ghost controls use accent text. Standard buttons are at least 44px tall with compact UI typography. Hover darkens solid buttons or changes secondary/ghost surfaces; active solid/secondary buttons move down 1px. Disabled controls retain explanatory adjacent text and use reduced opacity. Text fields use surface backgrounds, Strong Line borders and medium corners. The notes field is full-width, resizable and at least 160px tall. Visible focus applies to inputs, buttons, links, summaries and focusable containers.

### Navigation, tags and cards

Module accordions expose counts and current module lessons. A status SVG plus accessible status text distinguishes not started, started and done. Current lesson uses soft indigo and `aria-current="page"`; optional lab/reference tags use their semantic palette and text. Core lessons omit a sidebar tag. Selected filter chips have an accent border and pressed state. Goal and module cards use large corners and progress bars; the goal additionally has an accent border and soft accent fill.

### Persistent progress

Header progress links to the curriculum. Checking a guide checkpoint updates the goal, sidebar status and completion requirements in place while preserving the focused checkpoint. One checkpoint input belongs to each source checkpoint. Challenge checks, retryable knowledge question and autosaved notes appear once in Verify. The completion bar appears while Verify intersects the desktop viewport, and throughout phone lessons. Missing checkpoint/check/quiz requirements explain why completion is disabled. Before the desktop bar appears, lesson files own the primary button; once completion appears, file download becomes secondary. Completion changes the bar to Next lesson plus Reopen; all lessons stay unlocked.

**The Honest Progress Rule.** Keep completion requirements and browser-local status visible. Never imply that a checkbox or knowledge question inspected a filesystem or terminal.

Progress retains `nexus-academy-progress-v1` and schema 1, including checkpoints, challenge tasks, quiz answers, completed timestamps and notes. Export includes notes; import merges valid saved records. Storage failure shows a visible warning and supports export. Presentation changes must not change this contract.

### File browser and source blocks

Folder disclosures and a filtered file count precede the selected-file preview. Desktop uses a 300px tree plus a flexible preview (280px tree on tablet); phones switch between them. Source, illustrations and all-file filters remain reachable. Preview includes its path, size, lesson usage and exact download. Text previews are bounded to 180,000 characters with an explicit truncation label. Code keeps whitespace and horizontal scrolling; source paths and labels wrap safely. Copy controls provide inline success feedback. Do not insert private runtime files or filesystem endpoints into this browser.

### Search and dialogs

Search is a native modal, opened by header trigger or platform-aware Command/Ctrl K. Results group lessons, files and commands/snippets; recent queries are stored locally. Arrow keys move through results, Enter chooses, Escape closes and focus returns to its opener. File and image previews use their own labeled dialogs; images retain meaningful captions and recovery UI. Dialog widths are bounded by the viewport and height by 85vh; code/image content scrolls within them.

### Source imagery, accessibility and print

Home uses the actual supplied local-demo workspace capture, not generated evidence. Guide screenshots, diagrams and milestone captures keep their existing provenance and bytes; the build’s asset manifest points to immutable provenance. Exact source/download identities and all 40 lessons remain intact. Keep the skip link, explicit logo accessible name, visible focus and full-row checkbox labels. Print removes the shell/navigation/completion surfaces, expands instructional disclosures and wraps code for paper.

## Do's and Don'ts

### Do:

- **Do** retain intrinsic width, height and viewBox on inline SVG icons and progress rings.
- **Do** use horizontal scrolling for exact code and safe wrapping for long source paths.
- **Do** keep one checkpoint control per guide checkpoint, one challenge form and one notes field per lesson.
- **Do** preserve the supplied guide images and captures, their provenance and exact download bytes.
- **Do** retain keyboard focus, reduced motion, print behavior and both themes.

### Don't:

- **Don’t** restore the former Manrope/lavender Academy system or change the parent NEXUS design.
- **Don’t** hide the learning sequence behind exclusive content tabs or duplicate the action rail.
- **Don’t** encode optional labs, current position or completion with color alone.
- **Don’t** claim an authored expectation or extension lab is a captured working production feature.
- **Don’t** add text below 12px or wrap exact code destructively.

Evidence: extracted from `src/styles.css`, `src/app.js`, `src/core.mjs` and `src/index.html` after the user-authorized redesign. This document records implemented source behavior; deployment and browser verification are reported separately. Product truth remains in `PRODUCT.md`; surface strategy remains in `SURFACE.md` and `REDESIGN_BRIEF.md`.

Localization extension: the Academy header offers English, Français and العربية. Arabic sets document RTL, mirrors the sidebar, content margin and completion bar, and uses the bundled Noto Sans Arabic variable font under OFL. Code, file paths and explicitly original English technical-reference text retain LTR isolation. Translated UI text must remain at least 12px and selectors remain operable at 320px. Language changes preserve the existing progress schema and notes.

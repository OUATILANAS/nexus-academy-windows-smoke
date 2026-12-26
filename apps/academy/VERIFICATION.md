# Academy verification - 26 November 2026

- 11 Node tests passed: all lesson/challenge mappings, unlocked routing, completion prerequisites, incorrect/unchecked quiz rejection, persistence serialization, reopening, invalid/version-mismatched import, unknown keys, all 40 completions, safe asset paths and escaping.
- 5 Python build checks passed: original PDF/ZIP hashes, all 381 file bytes/hashes, all 40 ZIPs/README/hash manifests, every inline figure path, and subset-versus-standalone labeling.
- Browser: wrong-answer feedback, retry with correct answer, challenge/checkpoint requirements, completion enabled only when ready, completion+notes after reload, source file preview, global filename search, file filter and empty state.
- Browser at 320px: curriculum opens/closes via Escape, hidden sidebar is inert and document has no horizontal overflow. Code blocks scroll independently.
- Original PDF and source ZIP were not edited. Source matching is byte-based; the historical 104 app/lesson tests in the PDF were not rerun as part of authoring this separate website.
- First viewport passes at 390x844/1440x900 with #lesson-title and #tab-challenge. Actual 1512x810 capture inspected. All lesson2 inline images loaded in the browser. Detector returned an empty findings list.
- Independent finish reviewer: ship for supplied desktop/mobile captures and inspected source. Runtime/download checks were provided evidence, not independently rerun by reviewer.

Limits: browser-local self-report and knowledge checks, no student code execution, teacher review, accounts or cloud progress sync. The app reproduction target is the working local web foundation; advanced services remain labeled extension labs. Site publication audience remains private unless explicitly changed.

## Vercel production verification - 26 November 2026

Production: https://nexus-build-academy.vercel.app (Vercel READY; unauthenticated homepage/course data return HTTP 200).

Image repair: original file bytes and source paths remain in downloads/catalog, while website assets use immutable public `files/<sha256>.<ext>` aliases. This avoids private-host/dot-path filtering. Explicit image retry recovery was added; Copy buttons no longer shrink/wrap on narrow screens. Original PDF and source ZIP are unchanged.

Rerun: 20 backend tests, 40 application Flutter tests, 34 Python lesson tests, 10 Flutter lesson widget tests, 11 Node course tests and 7 build/integrity tests = **122 passed**. Both Flutter analyses and backend Ruff checks pass. Backend emits the previously documented non-failing AnyIO/Starlette deprecation warning. The native-device integration fixture requires a configured device/API and was not claimed as executed.

Live HTTP audit: all 381 source file entries including 257 PNG entries, original PDF/source ZIP hashes and all 40 lesson ZIPs verified; 419 distinct URLs, no failures. Evidence: output/academy/vercel-live-verification.json from repository root. Live browser visited all 40 lesson routes: 259 figure placements decoded, zero broken images. Browser exercised quiz rejection/retry/completion+reload, notes, file preview/copy/filter/empty state,320px navigation,light/dark and no document overflow.

Settled live desktop/mobile/1512 captures were independently reviewed. Initial CLI captures caught asynchronous loading and an unsettled resize transition; invalid captures were discarded and replaced after heading/image decode and closed-drawer checks. Final reviewer disposition: ship for the Vercel image/responsive bugfix scope. No native/FPS/paid-provider claim follows.

## Expected-result milestone upgrade — 26 November 2026

Current course checks: **13 Node tests and 8 Python build/integrity checks pass (21 total)**. The original application/backend source is unchanged; the historical 122-test full run above was not rerun for this content/UI extension. JavaScript syntax checks pass.

All 40 lessons have result metadata with practical checks/common mistakes and at least one screenshot or expected-output example. There are 39 screenshot placements across 28 distinct image references. Additional real-app captures were taken from an isolated, migrated, labeled demo workspace; original source/PDF/ZIP bytes remain unchanged. App captures and isolated widget fixtures carry different visible labels.

Live production audit: **429 distinct URLs verified**, including all 381 original file entries, 40 lesson ZIPs, original PDF/source ZIP and new milestone images; no failures. Report: `output/academy/milestone-live-verification.json`. Live browser sweep visited all 40 Expected result tabs and decoded all 39 placements with zero broken images. Enlargement was exercised locally. At 320px all four tabs remain visible and the document has no horizontal overflow. Settled live desktop/mobile captures are under `.impeccable/review/milestones`.

Expected outputs are labeled comparison contracts, not captured student command output. No student code execution, automatic grading, new account authorization or production service claims were introduced.

Independent finish reviewer disposition: **ship**, scoped to the new expected-result sections and responsive integration in supplied settled 1440px/390px live captures. No material fixes requested. Small screenshots are inspectable through enlargement; individual capture badges distinguish app versus widget references.

## Beginner reading flow — 26 November 2026
All 40 live lesson routes rendered at least three plain-language steps and an expandable full guide; no missing sections. Setup has eight actions. Verified full-guide expansion and the four original setup command blocks in Code & files. Inspected desktop 1440px and mobile 320px; mobile has no document overflow, all tabs remain visible, full guide starts collapsed. Current 13 Node and 8 Python checks pass; JavaScript syntax passes. Progress schema, quiz rules, original checkpoints and downloads are unchanged.

## Curriculum SVG sizing regression — 26 November 2026
Fixed the oversized filled curriculum arrow reproduced in the user's screenshot. Shared SVG markup now supplies intrinsic dimensions and stroke-only presentation; curriculum flex children cannot consume the title's width. Current 13 Node + 8 Python checks pass. Live browser: all 40 direct row arrows measure 20×20px with fill none; inspected 1512px desktop and 320px phone captures show readable compact rows, with no phone horizontal overflow. Course data/progress/download bytes are unchanged.

## Lab notebook redesign — 26 November 2026
Implemented REDESIGN_BRIEF.md in the existing static framework. New home route, adaptive shell/module status, linear lesson sections and section aliases, missing-requirement completion bar, filtered curriculum, folder/preview files and grouped search. The progress key/schema and original download bytes are unchanged. Variable Geist and Geist Mono WOFF2 files and OFL licenses are self-hosted.

- **14 Node + 8 Python tests pass (22 total)**; JavaScript syntax passes. Original backend/Flutter unchanged and not rerun.
- Actual browser: all 40 lessons render 4 sections, 201 total checkpoint controls and one quiz/notes form per lesson. Wrong/correct answer retry, all requirements, completion, notes and reload exercised using a temporary local QA record, then restored the pre-test progress. Search command results/keyboard/recents/focus return, file preview/usage/mobile back and drawer Escape exercised.
- **Lighthouse accessibility 100** on local home, lesson 1, curriculum and files. JSON reports: output/academy/redesign. These scores are automated audit evidence, not a full manual accessibility certification. The x64 Node/Chrome launcher failed; tests used bundled arm64 Node and Chrome/Brave.
- Media/layout check: 40 route/width/theme combinations (4 routes × 5 widths × 2 themes) at 375/768/1024/1280/1440 have no document overflow or visible text smaller than 12px. Reduced motion requests produce animation none and transition 0s. Print hides shell/completion, sets zero main margin and restores details after printing. Report and sample print PDF are in output/academy/redesign.
- Detector returned only font-popularity warnings; Geist/Geist Mono are explicitly mandated by the supplied brief.
- Fresh visual reviewer initially requested TOC containing-block correction, visible mobile type tags and valid settled Verify evidence. Corrected/recaptured all three; final disposition **ship**, all three scored resolved. No further material fixes from that review. DESIGN.md and .impeccable/design.json refreshed by the skill documenter.
- Vercel production READY at https://nexus-build-academy.vercel.app. Live sweep confirms all 40 sections, 201 checkpoints and 39 result image placements with no failures. HTTP audit verifies 429 distinct asset/download URLs without failures. Live frontend files and both WOFF2 fonts match local built bytes.

Preserved limitations: browser-local self-report, no student code execution or cloud progress; advanced modules remain extension labs. No native, API performance or commercial-provider results are claimed.

## French and Arabic Academy localization — 26 November 2026
Scope: Academy only; original Flutter/API untouched. Header selector supports English/French/Arabic, persists a separate validated language key and sets document lang/dir. Arabic shell mirrors navigation/context positions and uses self-hosted OFL Noto Sans Arabic. Code, copied payloads, paths and editable notes stay unchanged.

Coverage: 40 localized titles, learning summaries and beginner step sequences per language; 40 translated quiz questions and three choices each in the original answer order; 219 UI/summary translation entries per locale. Detailed original guide, checkpoint text, applied exercise wording, hints/answer explanations and screenshots remain English and are identified by a visible scope notice and language/direction attributes. This is not a claim of fully translated source material.

Current checks: **19 Node + 8 Python pass (27)**. Browser report `output/academy/languages/browser-checks.json` verifies 80 localized lesson routes and 96 route/theme/width combinations at 320/375/768/1024/1280/1440, zero failures. Notes/progress/code text remain identical through language switches; selected language survives reload; Arabic-title search and RTL drawer Escape/focus checked. French desktop and Arabic mobile screenshots inspected. No new Lighthouse score was measured for this extension.

Public Vercel: actual French and Arabic lesson titles, instructions, translated question and persisted RTL verified. HTTP integrity audit still verifies all 429 original/content-addressed download URLs, no failures. New frontend/locale/Arabic font/license bytes checked against build independently. Language JSON/JavaScript bytes checked again after final deployment.

## Simpler student startup — 26 November 2026
New additive student starter ZIP contains every original source entry byte-for-byte plus START_NEXUS.py and READ_ME_FIRST.md. Beginner setup uses Python 3.12 standard venv/pip, then one OS-specific start command. It creates configuration only if absent, migrates, builds Flutter and starts both servers. No uv executable or environment activation is required. Detailed original source remains accessible as advanced reference; setup lessons do not expose its legacy commands by default.

Fresh extraction was launched on macOS with alternate ports 18082/15190: actual pip install, successful migrations, release Flutter web build, READY and HTTP 200 for health/web. Windows/Linux instructions are provided without claiming device execution. All 31 automated checks pass (19 Node, 8 source/build, 4 launcher). Browser checks: 27 English/French/Arabic × width × lesson combinations, zero overflow, no visible uv commands, advanced disclosures closed, exact OS-specific command selection. Desktop/mobile command visuals were inspected; an inherited inline-code style collision was corrected with an explicit pre/code reset.

Progress requirements and storage stay unchanged. The first startup needs internet and can take several minutes. No existing user server, .env or database was replaced.

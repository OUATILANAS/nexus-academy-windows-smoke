# NEXUS Academy

A student build course based on the final illustrated NEXUS AI guide: 40 lessons, 201 guide checkpoints, all 381 supplied files and 40 lesson packs, always unlocked. Public website: https://nexus-build-academy.vercel.app.

## Run and build

The prebuilt `dist/` needs only static hosting:

```bash
python3 -m http.server 5196 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:5196. Rebuild inside the NEXUS repository with the immutable PDF/source ZIP present under `../../output/pdf`:

```bash
python3.12 build.py
node --test tests/*.test.mjs
python3.12 tests/verify_build.py
python3.12 tests/verify_live.py https://nexus-build-academy.vercel.app
```

Optional authoring scripts `author_challenges.py` and `author_milestones.py` regenerate their respective JSON inputs; the normal build reads reviewed JSON. `simple_steps.json` supplies beginner actions. No runtime secrets or databases are read by the builder.

## Learning flow

`#/` introduces the real app with an actual local-demo capture, links to start/continue, and six course modules. `#/curriculum` has lesson-type/status filters and module progress. Historical `#/lesson/1` through `#/lesson/40` and `#/files` remain valid.

Lessons follow one scrolling sequence: Files → Steps → Expected result → Verify. Section chips and the wide-screen contents link directly to sections, for example `#/lesson/2?s=verify`. Legacy section names `instructions`, `code`, `expected`, and `challenge` map to the appropriate section. Exact command blocks are inline, original guide text remains expandable, and every original guide checkpoint has one control. The completion bar names missing requirements; its primary action becomes Next after completion.

Expected results include 39 screenshot placements with honest actual-app/isolated-widget labels, expected backend outputs, checks and common mistakes. Images enlarge/download. The file library has a folder tree, source preview with basic syntax highlighting, lesson usage links, and mobile preview/back navigation. The command palette groups lessons, files and commands, supports keyboard navigation and retains the last five searches locally.

## Progress and privacy

The unchanged localStorage key `nexus-academy-progress-v1` retains its schema/course version, checkpoints, challenge checks, answers, completions and notes. Import validates and merges; export includes notes. Completing a lesson is a self-check, not automatic grading. There are no accounts, cloud progress, student uploads or execution of terminal commands. Recent searches use a separate optional local key.

The exact reconstruction target remains the supplied local Flutter/FastAPI web foundation. Agent/workflow/voice/RAG/offline services remain explicitly labeled extension work. Neither the redesign nor the course connects external accounts or requires paid AI keys.

## Design and assets

The user-approved `REDESIGN_BRIEF.md` defines the Lab notebook system: warm paper and ink, dark alternative, indigo actions, self-hosted variable Geist and Geist Mono. Actual font files and OFL licenses are under `assets/fonts`; downloads of the original project still contain its original Manrope assets unchanged. Existing guide captures retain their source provenance. Additional app capture hashes/origins are in `assets/milestones/provenance.json`.

Source aliases remain `files/<sha256>.<ext>` to avoid protected/dot paths; download attributes retain original names/bytes. Original PDF/source ZIP and all lesson-pack URLs remain unchanged. No artificial time or performance claims are shown.

## Deployment

The user selected Vercel. Deploy the prebuilt `dist/` with the existing project link (`vercel --cwd dist --prod`). No Python/AI credentials are deployed. Preserve `.openai/hosting.json` as historical identity; do not republish that host automatically. Hash routing works on ordinary static hosting. See VERIFICATION.md for measured checks and limits.

## Languages
The header language selector offers English, Français and العربية and saves the choice in `nexus-academy-language`. Arabic mirrors the layout and uses self-hosted Noto Sans Arabic (OFL). Lesson titles, learner summaries, beginner steps for all 40 chapters, quiz questions/choices, navigation and the website UI are translated. Original detailed guide wording, checkpoint descriptions, applied exercises, hints/explanations, screenshots and source downloads remain English and are labeled as original technical reference. Commands, paths, copied code, student notes and progress are never translated or reset.

Reviewed catalogs live under `src/locales/{fr,ar}.json`; the TSV files are editable authoring references, not runtime generators. `i18n.mjs` translates authored labels and tightly scoped numeric summaries only. DOM application skips code/preformatted source, file paths, editable text and explicit original-reference regions. Search matches both original and translated lesson titles.

## Beginner path without uv
Students now start with `downloads/NEXUS_Student_Starter.zip`: all original source bytes plus `START_NEXUS.py` and `READ_ME_FIRST.md`. Extract once, open that folder, install Python 3.12 and Flutter, and run `python3.12 START_NEXUS.py` (macOS/Linux) or `py -3.12 START_NEXUS.py` (Windows). The launcher uses standard-library venv and pip, initializes configuration only if missing, runs migrations, builds Flutter, starts both servers and opens the browser. It refuses occupied ports and preserves local data. Windows instructions are provided; the clean-extraction end-to-end run was measured on macOS only.

The starter link is primary for lessons 1–2 and home. The exact original illustrated ZIP stays linked in Files as an advanced reference. Lesson references and technical code blocks are collapsed by default; all original content remains accessible. The beginner route requires no uv, Docker, paid AI keys, environment activation or second terminal. The first run needs internet access and may take several minutes. Commands are inside the relevant step and the OS selector chooses exactly one command. Three-language beginner instructions were updated consistently.

Launcher regression checks: `python3.12 tests/test_student_starter.py`.

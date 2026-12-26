Lesson 40 of 40 | REFERENCE LESSON

# Verified results, recovery and troubleshooting

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run the web foundation from the matching source pack and document your final evidence and remaining extension limits.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Use the illustrated ZIP with web/index.html. Follow setup commands for your folder layout.

### Action 2

Keep API address, browser port and allowed origin consistent. Preserve an existing .env and database.

### Action 3

Compare your actual test results with the recorded verification. Separate working baseline features from future services.

## The matching code ZIP

Open Lesson_40_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

CORRECTED_VERIFICATION.md

project_reference/docs/DEPLOYMENT.md

project_reference/apps/flutter_app/web/index.html

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

The real baseline dashboard; exact names, dates and totals depend on your records.

### Result image 2 - Actual app screenshot

![Expected result](images/591782f99c34532fb95b6827d34fc7f11c9d9be0ec5348e3e251ffa0655d5ee9.png)

The real Completed filter with a checked server-backed task.

### Result image 3 - Actual app screenshot

![Expected result](images/2baeec325673da5d7208422525cb847ddbad6dd48ef793a5a065b1739dbedfbc.png)

A completed deterministic Demo conversation stored by the real app.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Demo login  >  workspace loaded
Create task  >  reload  >  record remains
Complete task  >  reload  >  Completed filter stays checked
Demo response completes  >  reload  >  saved transcript remains
```

Expected final reconstruction walkthrough. Sample names, dates and task counts can differ; match structure and behavior.

### What should work now

- [ ] Reproduce task create/reload and completion/reload

- [ ] Save and reload a finished Demo assistant response

- [ ] Document ports, source version, tests and unimplemented services

## Common mistakes

- [ ] Matching the screenshot does not replace persistence and permission checks.

- [ ] Future service layouts must stay labeled until their implementation works.

## Challenge to finish this lesson

### Finish the replica release checklist

- [ ] Reproduce task create/reload and completion/reload

- [ ] Save and reload a finished Demo assistant response

- [ ] Document ports, source version, tests and unimplemented services

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 40.1 - Direct web build works

What to do: Adds the missing web platform files to the corrected source ZIP, including web/index.html.

![Expected result](images/84816e27957b77c9fc21c7be540dc1c40eeb5575775dacb03bb4b8d33b205aaa.png)

Expected result: Direct web build works

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 40.2 - Commands find their files

What to do: Separates original-checkout paths from extracted-bundle paths and gives a complete local web build/start sequence.

![Expected result](images/771da7d9416978734c428164125407a5f1830c5fec18a8d1744d959649fb1e0d.png)

Expected result: Commands find their files

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 40.3 - Existing config preserved

What to do: Writes the first-install signing key into .env while preserving existing configuration.

![Expected result](images/f5afbbb149a3520a16b24e4efebce9f43fbb53c63cce676e5aa85c3773013c79.png)

Expected result: Existing config preserved

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 40.4 - Browser reaches API

What to do: Provides matching API URL, frontend origin and browser ports; explains existing server conflicts.

![Expected result](images/a8ccc0edca187c208147d7fe2a85e9a28dd680fe38bfe0675a80e147e6e5ffb6.png)

Expected result: Browser reaches API

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 40.5 - No arbitrary code wraps

What to do: Preserves Python syntax while formatting excerpts and uses valid shell continuations instead of arbitrary code-line wrapping.

![Expected result](images/38d19b48378500b955517a45300d310b50e2f93ae8cb9235cca26213561c1055.png)

Expected result: No arbitrary code wraps

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 40.6 - 104 tests, bounded scope

What to do: Records actual test outcomes and separates working baseline features from future service implementation.

![Expected result](images/67867cd571196930f3db45afd702528ead46a1eea2d63a8978c7c79fe4905998.png)

Expected result: 104 tests, bounded scope

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What does the recorded 104-test baseline establish?

- [ ] A. All 30 screens are production-ready

- [ ] B. Native voice and cloud billing work everywhere

- [ ] C. Specific verified web/lesson checks, not all advanced services

Hint: Keep API URL, browser origin and served build aligned. Use Chapter 40 recovery only for the older source-context ZIP.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/40

## Answer - read after trying

Correct answer: C

The guide reports 34 Python lessons, 10 Flutter lessons, 20 API tests and 40 app widget tests with a bounded web scope.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

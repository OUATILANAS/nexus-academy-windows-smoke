Lesson 39 of 40 | REFERENCE LESSON

# Copyable source map, verification and next changes

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Use your source/checksum map to explain how to restore one changed file and rerun the relevant checks.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Find Python lessons in code_examples/python, Flutter lessons in code_examples/flutter, and the runnable app in project_reference.

### Action 2

Run the included tests. Integrate one small working feature at a time.

### Action 3

After changing the app, rerun its original tests. Record passed checks, blockers and remaining work in docs/PROGRESS.md.

## The matching code ZIP

Open Lesson_39_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

README.md

CORRECTED_VERIFICATION.md

code_examples/README.md

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Hash of supplied file == SHA256_MANIFEST.json entry
Restore only the chosen source file in a disposable copy
Rerun the relevant checks
```

Expected recovery procedure. Do not overwrite your private .env or database to restore application code.

### What should work now

- [ ] Compare against the immutable supplied source

- [ ] Restore only a chosen reference file in a disposable copy

- [ ] Record commands and remaining blockers

## Common mistakes

- [ ] Never restore by overwriting your runtime .env or database.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Reproduce from a clean reference

- [ ] Compare against the immutable supplied source

- [ ] Restore only a chosen reference file in a disposable copy

- [ ] Record commands and remaining blockers

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 39.1 - Teaching code stays separate

What to do: Use code_examples/python for the new domain examples and code_examples/flutter for isolated visual lessons.

![Expected result](images/c56fce02c03c41c2ab89ee5727665c2967d20e548f4eabed084e58a40f28573d.png)

Expected result: Teaching code stays separate

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 39.2 - Web scaffold included

What to do: The corrected ZIP project_reference contains the web baseline, imports, locks, migrations and web scaffold. Compare with an existing checkout before integrating changes. Native folders are intentionally excluded.

![Expected result](images/b87393dc83f28e25f428b8fb0d72734ac10cc6f4d7cf2ff221b008ffb262a532.png)

Expected result: Web scaffold included

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 39.3 - Real end-to-end behavior

What to do: Run the included tests, then integrate one vertical slice at a time using real repositories, migrations and authorization.

![Expected result](images/9abfdfc7f007a5b948a77be950d334945660343f02cc3bdcc3c72b1d66364317.png)

Expected result: Real end-to-end behavior

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 39.4 - Regressions are checked

What to do: Rerun the original app suites after production changes; these teaching examples did not wire themselves into the application.

![Expected result](images/ab1648e90609971058056f07e8fd29db3c2a589e3d0a260b201925d0454313e8.png)

Expected result: Regressions are checked

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 39.5 - Evidence remains traceable

What to do: Update docs/PROGRESS.md with actual evidence, blockers and remaining work. Continue independent work when credentials/platforms are unavailable.

![Expected result](images/f35ff6be99c3903377b1e7ce71745152b2e8fe883e57099bc562a492e09cc21c.png)

Expected result: Evidence remains traceable

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Which source should you copy when a PDF excerpt omits imports?

- [ ] A. The complete matching file in the source pack

- [ ] B. A second duplicate route pasted into main.py

- [ ] C. A screenshot of the code

Hint: Never restore by overwriting your runtime .env or database.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/39

## Answer - read after trying

Correct answer: A

The source pack preserves exact bytes and import context; PDF excerpts explain a portion of the system.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

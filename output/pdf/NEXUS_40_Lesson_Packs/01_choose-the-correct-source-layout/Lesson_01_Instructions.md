Lesson 01 of 40 | CORE PATH

# Choose the correct source layout

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Extract the matching illustrated source pack into a new folder. Identify the app root and lesson root without modifying the reference files.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Download the student starter ZIP. Extract it into a new folder. Do not open files inside the ZIP preview.

### Action 2

Open the extracted folder in VS Code. You should see START_NEXUS.py and project_reference beside each other. Choose Terminal > New Terminal.

### Action 3

Go to lesson 2. Keep this folder open; you will run one command there. The other lessons explain the code after the app works.

## One command to launch

Working folder: the extracted starter folder containing START_NEXUS.py beside project_reference. In VS Code, open that folder, then choose Terminal > New Terminal. Choose just the command for your computer. Do not open a second terminal.

### macOS / Linux - starter folder

```
python3.12 START_NEXUS.py
```

### Windows - starter folder

```
py -3.12 START_NEXUS.py
```

Wait for READY. The first run downloads packages and compiles Flutter; allow a few minutes. Leave the terminal open. Open http://localhost:15188 if the browser does not open automatically. Choose Explore a demo workspace.

Stop with Ctrl+C. Next time, use the same command. Your saved work stays in project_reference. Do not delete that folder.

## If it does not start

- [ ] Python not found: install Python 3.12, reopen the terminal and use the correct command above.

- [ ] Flutter not found: complete the Flutter install and reopen the terminal.

- [ ] File not found: open the folder containing START_NEXUS.py, not the ZIP preview or project_reference.

- [ ] Port in use: stop your previous NEXUS terminal with Ctrl+C. Do not stop unrelated servers.

Install: https://www.python.org/downloads/release/python-31212/
Flutter: https://docs.flutter.dev/install
Version archive: https://docs.flutter.dev/install/archive

## The matching code ZIP

Open Lesson_01_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

README.md

CORRECTED_VERIFICATION.md

SHA256_MANIFEST.json

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
project_reference/
  pyproject.toml
  apps/flutter_app/web/index.html
code_examples/
illustrated_assets/
```

Expected extracted layout. You do not need to create a new Flutter scaffold when using this matching source pack.

### What should work now

- [ ] Find project_reference/apps/flutter_app/web/index.html

- [ ] Locate code_examples beside project_reference

- [ ] Compare a supplied file against SHA256_MANIFEST.json

## Common mistakes

- [ ] Do not mix the older source-context ZIP with this corrected web pack.

- [ ] Run commands in project_reference, not in the sibling code_examples folder.

## Challenge to finish this lesson

### Prepare a reproducible workspace

- [ ] Find project_reference/apps/flutter_app/web/index.html

- [ ] Locate code_examples beside project_reference

- [ ] Compare a supplied file against SHA256_MANIFEST.json

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 01.1 - Application root selected

What to do: Existing repository: application commands run from nexus_ai. Lessons live in docs/handbook/code_examples.

![Expected result](images/803c2914c0097ef714760eadede915e6569c4f9731ae5c3790fa6746bd703c14.png)

Expected result: Application root selected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 01.2 - Web scaffold included

What to do: Corrected ZIP: extract into a new empty directory. Application commands run from project_reference; lessons live beside it in code_examples. The web/index.html, manifest, icons and fonts are included.

![Expected result](images/e528336ff9940e5ffba42fb0d418e92aa43a6fa216df1f0a7ef92fd9d8a35345.png)

Expected result: Web scaffold included

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 01.3 - web/index.html present

What to do: Original ZIP: its project_reference is source context without platform scaffolds. Use the recovery in Chapter 40 before a web build, or switch to the corrected ZIP.

![Expected result](images/9d550afa4a21213d262197ca861dbf3eea1c68f76e2f8fdcd48be8e1b30bacd6.png)

Expected result: web/index.html present

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 01.4 - Imports remain intact

What to do: A PDF chapter may contain an excerpt or a placement pattern. Use the complete file from the ZIP and preserve its imports. Do not paste an excerpt as a duplicate route or standalone application.

![Expected result](images/99192d2e87582cbf264f2be1bff9772e0a37bcb1a19ca1698c96cfa35d59a46a.png)

Expected result: Imports remain intact

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 01.5 - Scope stays explicit

What to do: The current web foundation is runnable. BUILD NEXT modules and isolated teaching examples still need their named services, persistence and integration.

![Expected result](images/fdadfd69207d7960547f16755578b7787fcf4d8ebe094dc335f9fed2f4d2b2c6.png)

Expected result: Scope stays explicit

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Which directory is the app root in the extracted illustrated source pack?

- [ ] A. code_examples

- [ ] B. illustrated_assets

- [ ] C. project_reference

Hint: Keep the original ZIP untouched so you can restore individual reference files.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/1

## Answer - read after trying

Correct answer: C

project_reference contains the runnable backend, migrations and Flutter web scaffold. code_examples is a separate teaching package.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

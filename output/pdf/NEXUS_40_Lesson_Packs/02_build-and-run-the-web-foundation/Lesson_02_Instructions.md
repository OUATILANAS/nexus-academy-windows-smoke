Lesson 02 of 40 | CORE PATH

# Build and run the web foundation

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Create a task named Academy checkpoint, reload, complete it, then save a deterministic assistant response.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Install Python 3.12 and Flutter 3.32.8 using the links below. Close and reopen your terminal after installation.

### Action 2

Open the folder from lesson 1. Check that START_NEXUS.py is visible. In VS Code, choose Terminal > New Terminal.

### Action 3

Choose your computer type below and run its start command once. You do not need to activate a Python environment or open a second terminal.

### Action 4

Wait until the terminal says READY. The first run downloads packages and builds the app, so it can take a few minutes. Keep the terminal open.

### Action 5

The browser opens http://localhost:15188. Click Explore a demo workspace. No account or paid AI key is needed.

### Action 6

Create a task, then refresh. Your task should still be there. Complete it and find it under Tasks > Completed.

### Action 7

Open AI assistant. Keep Demo - simulated selected, send a message and wait for Response saved.

### Action 8

To stop, press Ctrl+C in the terminal. Next time, run the same start command. Your saved work stays in the project folder.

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

Open Lesson_02_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/.env.example

project_reference/pyproject.toml

project_reference/uv.lock

project_reference/scripts/dev.sh

project_reference/scripts/web.sh

project_reference/apps/flutter_app/web/index.html

project_reference/apps/flutter_app/pubspec.yaml

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/fb1ecd6abf30a82f8c55f3c498bae89d9edd64aea11e8da7af6dab7988e25848.png)

The real app after a fresh launch, before entering the demo workspace.

### Result image 2 - Actual app screenshot

![Expected result](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

The actual persisted demo workspace. Compare navigation, task queue and contextual panel; counts and dates may differ.

### What should work now

- [ ] Open the app on port 15188 and the API health on 18080

- [ ] Reload and find your task in Completed

- [ ] Reload a finished Demo conversation and find the saved answer

## Common mistakes

- [ ] A changed compiled API_URL requires a new Flutter web build.

- [ ] The frontend browser origin must exactly match the API allowlist, including port.

## Challenge to finish this lesson

### Launch your exact local web replica

- [ ] Open the app on port 15188 and the API health on 18080

- [ ] Reload and find your task in Completed

- [ ] Reload a finished Demo conversation and find the saved answer

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 02.1 - Sample workspace loaded

What to do: Open http://localhost:15188 and choose Explore a demo workspace.

![Expected result](images/4671f219059242a88f840028026c10e586ae3d3e2b17eada057f94024bb236f1.png)

Expected result: Sample workspace loaded

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 02.2 - Task remains stored

What to do: Create a task, reload and confirm that the task and session remain.

![Expected result](images/4ecccd40af23cb8b0642cb6e039f23db15c10dc44d91d963e19e0e4bdfca4ebe.png)

Expected result: Task remains stored

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 02.3 - Checked in Completed

What to do: Complete the task, open Tasks and select Completed. Reload, select Completed again and verify the task remains checked.

![Expected result](images/63fb935e719e913c2819d4b286b7189459f92c3fe87c9b75b2cd6fd3d3310a29.png)

Expected result: Checked in Completed

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 02.4 - Response saved

What to do: Open AI assistant. Keep Provider Demo - simulated. Send a test message and wait for Response saved. This tests the real local request/persistence path with deterministic demonstration output, not live model reasoning.

![Expected result](images/806d070c18fa064639aad3187bb3662a68ec4d51e8bb7f02f46b7c0009cbb38c.png)

Expected result: Response saved

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 02.5 - HTTP 200 / docs visible

What to do: Check http://localhost:18080/health and http://localhost:18080/docs. Stop the two test servers with Ctrl+C when finished.

![Expected result](images/cbb5efcd09b2a814f61f351ff12053f08d2be993fe0f8e4fd41a3e6d87f5bc41.png)

Expected result: HTTP 200 / docs visible

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

After changing the API address compiled into Flutter web, what must you do?

- [ ] A. Enable a paid AI key

- [ ] B. Rebuild the web app and match the allowed frontend origin

- [ ] C. Only refresh the page

Hint: Use two terminals and retain the matching 18080/15188 commands from this chapter.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/2

## Answer - read after trying

Correct answer: B

API_URL is compiled into the web bundle. The API origin allowlist must also match the browser URL.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

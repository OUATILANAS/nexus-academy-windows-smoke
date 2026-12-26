Lesson 06 of 40 | CORE PATH

# Flutter bootstrap and dependency injection

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Trace task creation from the button to the controller, API request and refreshed shared workspace.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open lib/main.dart. Find ProviderScope, which shares app state with widgets.

### Action 2

Open core/providers.dart. Follow how the app loads a workspace and saves a change.

### Action 3

Check that saving refreshes shared data, and leaving a screen does not cause late updates to a closed screen.

## The matching code ZIP

Open Lesson_06_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/apps/flutter_app/lib/main.dart

project_reference/apps/flutter_app/lib/core/providers.dart

project_reference/apps/flutter_app/lib/core/models.dart

project_reference/apps/flutter_app/pubspec.yaml

## A small code example

### Code - lib/main.dart - existing complete bootstrap

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'app/app.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const ProviderScope(child: NexusApp()));
}
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

The dashboard reads the same server-backed tasks/projects used by the other views.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Create task  >  authorized POST  >  reload workspace
Dashboard and project board show the same saved task
```

Expected shared-state behavior, not terminal output.

### What should work now

- [ ] Locate ProviderScope in main.dart

- [ ] Follow WorkspaceController.createTask into NexusApi

- [ ] Verify the dashboard and board agree after a confirmed mutation

## Common mistakes

- [ ] Search for createTask, updateTask and reload in core/providers.dart.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Wire data through Riverpod

- [ ] Locate ProviderScope in main.dart

- [ ] Follow WorkspaceController.createTask into NexusApi

- [ ] Verify the dashboard and board agree after a confirmed mutation

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 06.1 - Dependencies available

What to do: Initialize Flutter bindings before plugins and wrap the app in ProviderScope.

![Expected result](images/7691747aff6eac77d78b7b8a94de3c08e538b8f5e671c7007e63dd0d126a3681.png)

Expected result: Dependencies available

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 06.2 - Independent async state

What to do: Keep authentication and workspace loading in separate Riverpod controllers.

![Expected result](images/cbafba14ee301a0b28944671ec4204ce4d76c793299e620b0e862ec34dffa92b.png)

Expected result: Independent async state

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 06.3 - No build side effects

What to do: Have widgets watch AsyncValue; controllers perform network work. Avoid side effects in build.

![Expected result](images/f9795098aae5ae06954503bc1d129eb29f4e31cf6895c7cc26b2a8f778772839.png)

Expected result: No build side effects

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 06.4 - Dashboard / tasks agree

What to do: Reload or update shared server truth after mutations so dashboard, tasks and projects remain consistent.

![Expected result](images/ae897d3132c2898e8fab4af03568d1c6b5becd62ad9997de0dc9585fd1999788.png)

Expected result: Dashboard / tasks agree

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 06.5 - No updates after disposal

What to do: Use cancellation and mounted checks when asynchronous work can outlive the screen.

![Expected result](images/8c27a094205c070021d84fdf454b2964c13d7b2db68c13623c486661fda0b443.png)

Expected result: No updates after disposal

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Where should a network mutation normally live?

- [ ] A. In an application controller or repository

- [ ] B. Inside a widget build method

- [ ] C. In a CustomPainter paint method

Hint: Search for createTask, updateTask and reload in core/providers.dart.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/6

## Answer - read after trying

Correct answer: A

Build and paint are rendering paths. Side effects belong in the application/data layer.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

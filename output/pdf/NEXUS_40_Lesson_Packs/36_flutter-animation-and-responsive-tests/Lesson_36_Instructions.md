Lesson 36 of 40 | CORE PATH

# Flutter animation and responsive tests

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Execute the isolated widget tests and explain what draft retention, real timed drag and reduced-motion tests prove.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Run the Flutter lesson tests in the reference files.

### Action 2

Check pending and failed saves do not show success or move tasks early.

### Action 3

Test draft retention, 320px width, Back navigation, dragging, hidden animations and reduced motion.

### From the extracted starter folder

```
cd code_examples/flutter
flutter pub get
flutter test
```

## The matching code ZIP

Open Lesson_36_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/test/lessons_test.dart

project_reference/apps/flutter_app/test/motion_test.dart

project_reference/apps/flutter_app/test/workspace_motion_test.dart

## A small code example

### Code - lessons_test.dart - complete widget tests

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:nexus_code_lessons/focus_layout.dart';
import 'package:nexus_code_lessons/motion_widgets.dart';
import 'package:nexus_code_lessons/particle_core.dart';
import 'package:nexus_code_lessons/project_transition.dart';
import 'package:nexus_code_lessons/saved_task.dart';
import 'package:nexus_code_lessons/event_views.dart';
import 'package:nexus_code_lessons/workflow_canvas.dart';

Widget host(Widget child, {bool reduced = false}) => MaterialApp(
  home: MediaQuery(
    data: MediaQueryData(disableAnimations: reduced),
    child: Scaffold(body: child),
  ),
);
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/f536f1b93c79816b37b87426218d39d4f1531af56b90cfa42a3413eb7a0677d1.png)

Actual lesson fixture; use tests to verify that Saved is absent.

### Result image 2 - Isolated lesson widget

![Expected result](images/f5de901c5f5624f296d5e7cb790fb6408522a7e7f3390a7ed497ba35df302cde.png)

Actual lesson fixture showing the unchanged task and error.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
10 Flutter lesson tests: All tests passed!
40 application widget tests: All tests passed!
```

Expected suite totals for the supplied baseline. Run the two packages separately. Native-device and performance verification are separate.

### What should work now

- [ ] Run formatting and Flutter analysis

- [ ] Run all 10 isolated lesson tests

- [ ] Separate them from the 40 application widget tests

## Common mistakes

- [ ] Use the separate code_examples/flutter package, not the app root, for the lesson suite.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Run the Flutter evidence suite

- [ ] Run formatting and Flutter analysis

- [ ] Run all 10 isolated lesson tests

- [ ] Separate them from the 40 application widget tests

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 36.1 - Saved is absent

What to do: Hold a save Future incomplete to prove success is not shown prematurely.

![Expected result](images/709195ce2aa2406e2ab78a6d35a53652bbe1d446fc4c21e9b7e30d691e588a30.png)

Expected result: Saved is absent

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 36.2 - Task remains in progress

What to do: Test failure with the old task position/status preserved.

![Expected result](images/333fc4f4709bfc10047ac87e81f3c841c3c0701053224a26fd7891efe29a4093.png)

Expected result: Task remains in progress

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 36.3 - Draft is retained

What to do: Toggle focus, resize to 320px and verify draft retention.

![Expected result](images/10f70171804b6df088b00c7e06ecd59bd069f161fd29d7dc1e585d7a38f86255.png)

Expected result: Draft is retained

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 36.4 - No leaked ticker error

What to do: Navigate the Hero forward/back, stop the core for hidden/reduced states and dispose it.

![Expected result](images/9c87ed4fdf39c50bb90996923d4aaacfe5aab8b65853c20cfe2c6aaed899c9b2.png)

Expected result: No leaked ticker error

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 36.5 - 10 lesson tests pass

What to do: Use real timed pointer gestures for node dragging and verify state-driven labels.

![Expected result](images/c65a95e5376771b97b444d0b589ff601db4e011aebd9e53c3120c242fffd0fb6.png)

Expected result: 10 lesson tests pass

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does a widget test certify sustained 60 FPS on phones?

- [ ] A. No, representative-device profiling is separate

- [ ] B. Yes, if it finishes quickly

- [ ] C. Only if a particle is visible

Hint: Use the separate code_examples/flutter package, not the app root, for the lesson suite.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/36

## Answer - read after trying

Correct answer: A

Functional widget tests and actual device frame/energy profiling answer different questions.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

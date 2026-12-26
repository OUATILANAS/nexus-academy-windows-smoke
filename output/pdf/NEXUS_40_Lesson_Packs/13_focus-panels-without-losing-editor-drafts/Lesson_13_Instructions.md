Lesson 13 of 40 | OPTIONAL EXTENSION LAB

# Focus panels without losing editor drafts

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Enter a draft, collapse the context panel and resize to phone width without losing editor identity.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open focus_layout.dart and run the isolated lesson.

### Action 2

Type a draft. Enter and exit focus mode. The same text must remain.

### Action 3

Test phone width and reduced motion. Keep a visible Exit control and support Escape or Back in the app shell.

## The matching code ZIP

Open Lesson_13_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/focus_layout.dart

code_examples/flutter/test/lessons_test.dart

## A small code example

### Code - focus_layout.dart - complete local focus-layout lesson

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class FocusLesson extends StatefulWidget {
  const FocusLesson({super.key});
  @override
  State<FocusLesson> createState() => _FocusLessonState();
}

class _FocusLessonState extends State<FocusLesson> {
  bool focus = false;
  final draft = TextEditingController();
  @override
  void dispose() {
    draft.dispose();
    super.dispose();
  }
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/dd304e98b8b544f4504dd2102e87def08e19d71b8915eb2a7f47683d9eb71e07.png)

Actual lesson widget with a draft and visible context.

### Result image 2 - Isolated lesson widget

![Expected result](images/4b98009cdbf94887ddc7ce686b18dc39ff0b29fd2dd35cccdf271d72d7edf467.png)

Actual lesson widget with the same draft and a collapsed context panel. This is a layout lesson, not saved focus history.

### What should work now

- [ ] Run focus draft retention tests

- [ ] Check hidden panels cannot receive focus

- [ ] Locate an obvious Exit focus action

## Common mistakes

- [ ] Do not recreate the editor when panels collapse.

- [ ] A layout toggle is not a durable focus timer.

## Challenge to finish this lesson

### Retain the focus draft

- [ ] Run focus draft retention tests

- [ ] Check hidden panels cannot receive focus

- [ ] Locate an obvious Exit focus action

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 13.1 - Draft identity preserved

What to do: Keep one TextEditingController and editor subtree while toggling layout.

![Expected result](images/f1ecda88e469a263716ac61484c5c13b421a30e7909d1f0febc009db6bd88036.png)

Expected result: Draft identity preserved

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 13.2 - Same editor gains space

What to do: Animate bounded panel width rather than constructing a separate focus editor.

![Expected result](images/e0ee15b35a4f6b313a19a1b80a913e0c09c4893c26b851306e54308a20f81329.png)

Expected result: Same editor gains space

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 13.3 - No hidden keyboard stops

What to do: Exclude hidden panel focus/semantics and stop its tickers in a full integration.

![Expected result](images/bf4fae91cb487edc4641a682474c38c605af26d71132971c16e3abf213f7a3f1.png)

Expected result: No hidden keyboard stops

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 13.4 - Return to normal layout

What to do: Keep an obvious Exit control and add Escape/back behavior at the shell.

![Expected result](images/b850fca2fc901ac467966a38f9a2a10f98f3a8e7343f8c338bf1818e679c1523.png)

Expected result: Return to normal layout

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 13.5 - Draft remains editable

What to do: Handle mobile where side panels are already hidden; reduced motion changes layout immediately.

![Expected result](images/ca6105c00d7f5994de82ed03827638cf7df6d1e8e4a228625c7e15ac3aff88c6.png)

Expected result: Draft remains editable

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Is a focus layout toggle automatically a durable timer session?

- [ ] A. Yes, if the panel animates

- [ ] B. Yes, if text remains visible

- [ ] C. No, sessions need timestamp-based persistence

Hint: Keep one TextEditingController across both layouts.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/13

## Answer - read after trying

Correct answer: C

Visual focus and tracked focus history are separate concerns. Timer correctness requires real start/pause/end records.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

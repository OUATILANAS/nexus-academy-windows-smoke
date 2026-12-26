Lesson 12 of 40 | OPTIONAL EXTENSION LAB

# Post-save Kanban movement

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run success and failure versions of the task movement lesson and compare the card position.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open saved_task.dart and run the isolated lesson.

### Action 2

While saving, leave the task in its old column and block duplicate clicks.

### Action 3

Move it only after success. On failure, keep the old status and offer Retry.

## The matching code ZIP

Open Lesson_12_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/saved_task.dart

project_reference/apps/flutter_app/lib/core/providers.dart

project_reference/apps/flutter_app/lib/features/productivity/projects_page.dart

## A small code example

### Code - saved_task.dart - complete confirmation/movement lesson

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class SavedTaskLesson extends StatefulWidget {
  const SavedTaskLesson({super.key, required this.save});
  final Future<void> Function() save;
  @override
  State<SavedTaskLesson> createState() => _SavedTaskLessonState();
}

class _SavedTaskLessonState extends State<SavedTaskLesson> {
  bool done = false, pending = false;
  String? error;
  Future<void> complete() async {
    if (pending || done) return;
    setState(() {
      pending = true;
      error = null;
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/16ca37dec02cd912eebaa9d346d398a0a27dafdbc7e3532ab579a4cac3dbb7ce.png)

Actual isolated task widget in its initial position.

### Result image 2 - Isolated lesson widget

![Expected result](images/6b0ce0feb09754d290d4e991705d5205bf508728cae2363623d6bb69fd1d402e.png)

Actual isolated fixture after its Future resolves, with Saved - completed.

### Result image 3 - Isolated lesson widget

![Expected result](images/f5de901c5f5624f296d5e7cb790fb6408522a7e7f3390a7ed497ba35df302cde.png)

Actual rejected-save fixture. The card remains in progress and the error stays visible.

### What should work now

- [ ] Confirm pending state leaves the card in progress

- [ ] Confirm failed save never labels it completed

- [ ] Confirm reduced motion reaches the same final state immediately

## Common mistakes

- [ ] A visually moved card is not proof the server saved it.

- [ ] On conflict/failure keep the old state and offer recovery.

## Challenge to finish this lesson

### Make the task move only after success

- [ ] Confirm pending state leaves the card in progress

- [ ] Confirm failed save never labels it completed

- [ ] Confirm reduced motion reaches the same final state immediately

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 12.1 - Card stays in old column

What to do: Keep the card in its previous status while the versioned write is pending.

![Expected result](images/db0db8e3140ac6bbbafee4d8a89f1daaf3e1cc24c8bf50a6587b2019d84f017c.png)

Expected result: Card stays in old column

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 12.2 - Busy state is visible

What to do: Inject the repository write as a Future; show busy and reject duplicate clicks.

![Expected result](images/cca0a9ad0bf459fea06c569b2fff1b17682108df48d35f13ff5a6c0b1be759d3.png)

Expected result: Busy state is visible

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 12.3 - Saved - completed

What to do: Only on success update state and align/translate the card into the completed position.

![Expected result](images/f7fc2d6b8811b9681748efb7727f97653d4bc8b323a65ee1ae13c89cd72bc254.png)

Expected result: Saved - completed

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 12.4 - Error and retry visible

What to do: On conflict/failure preserve the old status, show the error and allow retry/reload.

![Expected result](images/13526570fa4594fce40b67fba03079dca0d902536e994d66a5daa596003af886.png)

Expected result: Error and retry visible

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 12.5 - Navigation disposes preview

What to do: Use a real board overlay/FLIP mechanism for cross-column layout, with one semantics identity and disposal on navigation.

![Expected result](images/fecf3a4079557ea533f00d961d0c1f592095d59f2faa5391140f0e98f934aa81.png)

Expected result: Navigation disposes preview

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What should happen when a task status save fails?

- [ ] A. Keep the prior status and show a retryable error

- [ ] B. Move it to Done anyway

- [ ] C. Hide the task permanently

Hint: The real board needs stable IDs and old/new bounds for a cross-column glide.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/12

## Answer - read after trying

Correct answer: A

The board must reflect confirmed server state; optimistic motion cannot fabricate success.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

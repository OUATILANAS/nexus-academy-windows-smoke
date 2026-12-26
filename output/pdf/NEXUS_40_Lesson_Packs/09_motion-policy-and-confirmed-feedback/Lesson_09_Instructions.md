Lesson 09 of 40 | CORE PATH

# Motion policy and confirmed feedback

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Use the isolated lesson tests to compare pending, successful and failed save feedback.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open motion_widgets.dart. Find the shared animation settings and reduced-motion rule.

### Action 2

Start a save. It should begin immediately and block repeated Save clicks.

### Action 3

Show Saved only after success. Make a save fail and check that Retry is available.

## The matching code ZIP

Open Lesson_09_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/motion_widgets.dart

project_reference/apps/flutter_app/lib/shared/motion/motion_system.dart

project_reference/apps/flutter_app/lib/shared/motion/action_feedback.dart

## A small code example

### Code - motion_widgets.dart - policy, button and counter

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'package:flutter/material.dart';

bool reduceMotion(BuildContext context) {
  final media = MediaQuery.of(context);
  return media.disableAnimations || media.accessibleNavigation;
}

class LessonButton extends StatefulWidget {
  const LessonButton({super.key, required this.save});
  final Future<void> Function() save;

  @override
  State<LessonButton> createState() => _LessonButtonState();
}

class _LessonButtonState extends State<LessonButton> {
  bool busy = false;
  String message = '';
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/f536f1b93c79816b37b87426218d39d4f1531af56b90cfa42a3413eb7a0677d1.png)

Actual isolated Flutter lesson capture with an unresolved Future; Saved is absent.

### Result image 2 - Isolated lesson widget

![Expected result](images/5138b4386b3e7a2eba5ed96cc0ca41a0a824f660180c65b907386885e5f91eb4.png)

Actual lesson widget after a successful injected Future. It does not prove a production database write.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Pending Future: Saving (no Saved label)
Successful Future: Saved
Rejected Future: Not saved. Try again.
```

Expected labels in the isolated save-button lesson. Production saves still require the real repository.

### What should work now

- [ ] Run the pending-save widget test

- [ ] Verify no Saved label before the Future completes

- [ ] Compare normal and system reduced-motion behavior

## Common mistakes

- [ ] Do not wait for animation before starting the save.

- [ ] Do not display a success check until the real Future succeeds.

## Challenge to finish this lesson

### Never celebrate an unconfirmed save

- [ ] Run the pending-save widget test

- [ ] Verify no Saved label before the Future completes

- [ ] Compare normal and system reduced-motion behavior

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 09.1 - Reduced motion wins

What to do: Resolve system disableAnimations/accessibleNavigation before user intensity settings.

![Expected result](images/5196db75e6c0384635d55052d405fddbe6316959cf679e96d1b35ee166475033.png)

Expected result: Reduced motion wins

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 09.2 - One in-flight mutation

What to do: Centralize durations/curves and use short bounded feedback. Disable duplicate submissions while pending.

![Expected result](images/8c7f861e9c10d143af541ec5b0234c549e045a9ae2bf4917b926bc74fe2231b3.png)

Expected result: One in-flight mutation

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 09.3 - No animation delay

What to do: Send the real save immediately; do not wait for choreography.

![Expected result](images/90e7b0b85dac06350ec36798215495dd1e50bbcecbf96d52a3ab2410cf37281f.png)

Expected result: No animation delay

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 09.4 - Saved or retry state

What to do: Only show Saved after the injected Future completes successfully. On failure keep a clear retry path.

![Expected result](images/9f337fb57f58c27b457e868c27d8a00974be5fe9981919b15e15e170f8720044.png)

Expected result: Saved or retry state

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 09.5 - No full-screen rebuild

What to do: For continuous effects use painter repaint/listenable isolation, not a screen-wide setState loop.

![Expected result](images/bde7a090fa9922eeec5518b400a928929aa3094640ba30c1adc714b763b6a8ec.png)

Expected result: No full-screen rebuild

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

When may the interface show Saved?

- [ ] A. After the repository confirms success

- [ ] B. As soon as the button is pressed

- [ ] C. When its animation ends

Hint: Inject a Completer to hold a save pending in the widget test.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/9

## Answer - read after trying

Correct answer: A

An animation cannot establish persistence. Success must follow the actual write outcome.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

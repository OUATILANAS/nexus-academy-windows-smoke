Lesson 10 of 40 | CORE PATH

# Procedural Living AI Core

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Identify sphere generation, 3D rotation, perspective and lifecycle gating in the supplied renderer.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open particle_core.dart. Find how dots form a rotating sphere.

### Action 2

Run the isolated widget using the lesson setup. Try reduced motion and hide the screen; the animation should stop.

### Action 3

Connect real app states through the core activity controller. Do not show voice or collaboration as working services.

## The matching code ZIP

Open Lesson_10_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/particle_core.dart

project_reference/apps/flutter_app/lib/shared/motion/living_core.dart

project_reference/apps/flutter_app/lib/shared/motion/motion_system.dart

## A small code example

### Code - particle_core.dart - complete minimal painter and lifecycle widget

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class LessonCore extends StatefulWidget {
  const LessonCore({super.key, this.visible = true, this.count = 90});
  final bool visible;
  final int count;

  @override
  State<LessonCore> createState() => _LessonCoreState();
}

class _LessonCoreState extends State<LessonCore>
    with SingleTickerProviderStateMixin, WidgetsBindingObserver {
  late final AnimationController clock;
  bool foreground = true;
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Isolated lesson widget

![Expected result](images/005758c445d41ae78cb02caae8a1634be0cae8a512db4b609d3288c5c2f9029b.png)

Actual Flutter lesson renderer in a still capture; rotation must be checked in your running app.

### Result image 2 - Actual app screenshot

![Expected result](images/adf4d7f03ace173bb56c9b5262ae77da3bfc76e969d5f398a890b8f5e18a67ea.png)

Actual existing Core space with a Double Helix appearance. A visual style does not enable voice or agent capabilities.

### What should work now

- [ ] Find the CustomPainter repaint clock

- [ ] Verify reduced motion produces a still semantic state

- [ ] Hide or background the core and confirm continuous work stops

## Common mistakes

- [ ] A still image cannot verify rotation or frame rate.

- [ ] Stop ticks offscreen, in inactive routes, in the background and under reduced motion.

## Challenge to finish this lesson

### Understand the living core

- [ ] Find the CustomPainter repaint clock

- [ ] Verify reduced motion produces a still semantic state

- [ ] Hide or background the core and confirm continuous work stops

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 10.1 - Bounded particle geometry

What to do: Use a deterministic mathematical sphere, rotate in 3D, project with a safe camera distance and draw back-to-front.

![Expected result](images/d91add0dd6ab567f20f5bc6cd6ca7d84fe50e2caeb4cc3470ac10f163df4909d.png)

Expected result: Bounded particle geometry

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 10.2 - Widget tree stays stable

What to do: Pass the clock to CustomPainter.repaint so frame ticks do not rebuild the entire app.

![Expected result](images/40fd2aa76f36fb7c629fcc79dde1d15611ac06ba1ab1918e0f844d1d51a6664c.png)

Expected result: Widget tree stays stable

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 10.3 - No active hidden clock

What to do: Bound count, stop for reduced motion/inactive/background and dispose controller/observer registrations.

![Expected result](images/0ab2ea9adf94229969808de8f150c2e803465422923f86bab845d857d4d49245.png)

Expected result: No active hidden clock

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 10.4 - Core stops while hidden

What to do: Have the parent pass visible=false when offscreen. In the real app reuse VisibilityDetector/MotionClock.

![Expected result](images/a7e2fe3d9aa34e5ce52fcc93df96c9842137defa2cb14f335a1d0802302067e9.png)

Expected result: Core stops while hidden

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 10.5 - No invented voice state

What to do: Bind actual request/write states through the existing core activity controller. No fake voice/collaboration in operational screens.

![Expected result](images/6c61d9e65564ed2eb02f28584ed5462157fd4570005ce3ceba804d7ae7cd16cf.png)

Expected result: No invented voice state

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What does a procedural sphere visualize here?

- [ ] A. Measured model intelligence

- [ ] B. Live microphone capture in every state

- [ ] C. Application state, not an actual model neural network

Hint: Use the existing Motion laboratory with explicit fixture states.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/10

## Answer - read after trying

Correct answer: C

The geometry is a visual identity. Operational labels must come from real events, and preview audio states must remain labeled.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

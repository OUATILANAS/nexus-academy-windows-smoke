Lesson 27 of 40 | OPTIONAL EXTENSION LAB

# Workflow canvas and node dragging

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Drag the trigger node in the canvas lesson and verify its connection follows in graph coordinates.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the workflow canvas lesson. Keep node positions separate from zoom and pan.

### Action 2

Drag a node, update its lines and save its position after dropping.

### Action 3

Validate connections in the workflow service. Add keyboard movement and use only real run events for activity effects.

## The matching code ZIP

Open Lesson_27_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/workflow_canvas.dart

code_examples/flutter/test/lessons_test.dart

## A small code example

### Code - workflow_canvas.dart - complete local layout lesson

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'package:flutter/material.dart';

class WorkflowLesson extends StatefulWidget {
  const WorkflowLesson({super.key});
  @override
  State<WorkflowLesson> createState() => _WorkflowLessonState();
}

class _WorkflowLessonState extends State<WorkflowLesson> {
  final positions = <String, Offset>{
    'trigger': const Offset(40, 70),
    'summary': const Offset(300, 70),
  };
  final transform = TransformationController();
  Offset? dragStart;
  @override
  void dispose() {
    transform.dispose();
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/8afcbdb6ec6f38903bd3a974eb67ac6e03c38e00cad56564a2db6e13522fb588.png)

Actual isolated editor fixture. It does not execute scheduled workflows.

### Result image 2 - Isolated lesson widget

![Expected result](images/1fe0f2355917a57a5de90084478fc9e618f82313d376e2048c997ff2baddba15.png)

Actual Flutter lesson after a timed pointer drag; the connection follows the new node position.

### What should work now

- [ ] Run the timed pointer-drag test

- [ ] Explain local coordinates versus viewport transforms

- [ ] Identify where editor positions would be persisted on drop

## Common mistakes

- [ ] Add a keyboard outline and real execution events before a production workflow studio.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Keep nodes and connections together

- [ ] Run the timed pointer-drag test

- [ ] Explain local coordinates versus viewport transforms

- [ ] Identify where editor positions would be persisted on drop

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 27.1 - Pan / zoom do not corrupt model

What to do: Keep graph coordinates separate from viewport coordinates using a TransformationController.

![Expected result](images/057da7216c4a0f58cf0ece5df4330b2b133af98385320a602b2757f70cc3b72c.png)

Expected result: Pan / zoom do not corrupt model

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 27.2 - Same node after rebuild

What to do: Give each node a stable ID and retain editor position state.

![Expected result](images/9554696e3b6d98cc32a436a53a66f5c81d0013ca041d74a2a7826ef296b85319.png)

Expected result: Same node after rebuild

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 27.3 - Connection follows real node

What to do: Handle local drag deltas, repaint connecting curves and persist positions only on drop/debounce.

![Expected result](images/a81af3bb0530ef349cc18aac2474361e43e2fa9e1a36762364fda2b53665bf33.png)

Expected result: Connection follows real node

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 27.4 - Invalid edge is rejected

What to do: Validate port connections in the workflow service rather than accepting arbitrary visual edges.

![Expected result](images/7747c897a53443df8f9200b6dd6e6e687f4c91d00edcd7557069c85ae3f5aa0c.png)

Expected result: Invalid edge is rejected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 27.5 - Accessible production target

What to do: Add a keyboard outline/move alternative, configuration panel, minimap and actual run-event overlays.

![Expected result](images/9fdf2d36b46ef0639e523ab3d0a404b62466d4eb0834e3f3bc08cb409fb75f9e.png)

Expected result: Accessible production target

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Should dragging send a server write on every animation frame?

- [ ] A. No, persist on drop or bounded debounce

- [ ] B. Yes, for smoother motion

- [ ] C. Only when zoomed in

Hint: Add a keyboard outline and real execution events before a production workflow studio.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/27

## Answer - read after trying

Correct answer: A

Frame-rate editor interactions should remain local; persist deliberate state changes efficiently.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

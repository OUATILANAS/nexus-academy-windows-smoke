Lesson 25 of 40 | OPTIONAL EXTENSION LAB

# Agent editor and execution monitor

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Feed the timeline ordered fixture events and describe how cursor-based reconnect would avoid duplicates.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the agent editor and monitor lesson. Validate model, permissions and budget fields.

### Action 2

Save a fixed agent definition before starting a run. Load real saved events for the monitor.

### Action 3

Show clear statuses. Connect Cancel and Approve to real actions; animate only actual delegation events.

## The matching code ZIP

Open Lesson_25_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/event_views.dart

code_examples/python/agents.py

## A small code example

### Code - RunEvent and RunTimeline - actual event list widget

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'package:flutter/material.dart';

class RunEvent {
  const RunEvent(this.sequence, this.label, this.state);
  final int sequence;
  final String label, state;
}

class RunTimeline extends StatelessWidget {
  const RunTimeline({super.key, required this.events});
  final List<RunEvent> events;
  @override
  Widget build(BuildContext context) => ListView.builder(
    itemCount: events.length,
    itemBuilder: (_, i) => ListTile(
      title: Text(events[i].label),
      subtitle: Text('${events[i].sequence} - ${events[i].state}'),
    ),
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/9fb783c96260de0af9bc89dc30f703aa20e3e039894a9d4c5de906485dd31406.png)

Actual lesson widget rendering provided fixture events, not a running agent service.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
1 · queued
2 · running
3 · succeeded
```

Illustrative event shape. The pictured widget renders supplied fixtures; no multi-agent service is running.

### What should work now

- [ ] Identify sequence and terminal state fields

- [ ] Label fixtures explicitly

- [ ] Describe the actual API backing approve and cancel

## Common mistakes

- [ ] The supplied RunTimeline is a view; create the event store and subscription separately.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Render only real execution events

- [ ] Identify sequence and terminal state fields

- [ ] Label fixtures explicitly

- [ ] Describe the actual API backing approve and cancel

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 25.1 - Typed configuration accepted

What to do: Build a form from typed agent-definition fields with permission/model/budget validation.

![Expected result](images/51da225257ecb744e5f4ef8c41c4fee35286765a4ad05574b1f87f08af5d2f0e.png)

Expected result: Typed configuration accepted

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 25.2 - Run references fixed version

What to do: Save immutable definition versions before creating runs.

![Expected result](images/a68c1a6fc299a8d3f45a47d8d91b6d6ee56b1b659703b158e7604a725b785f5a.png)

Expected result: Run references fixed version

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 25.3 - No missing / repeated rows

What to do: Load actual durable events after an authorized sequence cursor and deduplicate on reconnect.

![Expected result](images/dc7331c4565843b883d4846f3a999b89babb68c55410ee1ee386cf1b68068162.png)

Expected result: No missing / repeated rows

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 25.4 - Text reflects true state

What to do: Use state text/timeline for queued/running/waiting approval/cancelled/failed/succeeded.

![Expected result](images/9a4090e485644ba7e3416e32d566784ff179c0f0967af4169013bb8da7eb65f6.png)

Expected result: Text reflects true state

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 25.5 - No simulated collaboration

What to do: Only animate agent communication for actual delegation events; offer real cancel/approve actions.

![Expected result](images/addcc50032b21516a72cad57bbd656a4682f7bad23012fdbeef60c72cb9722a9.png)

Expected result: No simulated collaboration

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What should drive an animated agent communication path?

- [ ] A. A random timer

- [ ] B. The presence of two agent icons

- [ ] C. A durable real delegation or run event

Hint: The supplied RunTimeline is a view; create the event store and subscription separately.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/25

## Answer - read after trying

Correct answer: C

Execution visuals must reflect actual events, not decorate a nonexistent runtime.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

Lesson 38 of 40 | REFERENCE LESSON

# All 30 screens: code reuse and build sequence

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Classify the 30 requested screens as existing, partial or future and map one future screen to its missing backend.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Use the screen list to choose one next feature. Reuse existing repositories and feature folders.

### Action 2

Build working storage and services before adding monitors or charts.

### Action 3

Keep unfinished screens clearly unavailable. Test loading, empty, error, saved, keyboard and phone layouts.

## The matching code ZIP

Open Lesson_38_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/docs/ROADMAP.md

project_reference/docs/PROGRESS.md

project_reference/docs/ARCHITECTURE.md

## A small code example

### Code - A feature-state composition pattern

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
LessonState(
  loading: loading,
  empty: records.isEmpty,
  error: failureMessage,
  retry: reload,
  child: ListView.builder(
    itemCount: records.length,
    itemBuilder: (context, i) => ListTile(
      title: Text(records[i].title),
      onTap: () => openRecord(records[i].id),
    ),
  ),
)
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Existing / partial screens: backed by real records and controls
BUILD NEXT screens: not completed services
```

Expected classification when auditing the 30-screen map. A route or reference layout alone does not complete a feature.

### What should work now

- [ ] Identify existing task/note/assistant screens

- [ ] Identify future voice/agent/workflow services

- [ ] Record one complete vertical-slice acceptance plan

## Common mistakes

- [ ] Use the BUILD NEXT labels and preserve them in your own feature report.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Audit the complete screen map

- [ ] Identify existing task/note/assistant screens

- [ ] Identify future voice/agent/workflow services

- [ ] Record one complete vertical-slice acceptance plan

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 38.1 - Consistent ownership

What to do: Use the feature-first UI folders and the same authenticated repositories across screens.

![Expected result](images/e8d7e182aa2e3b1a058abaab3d6c187f8cfc8f114116399a2ac48cf46ab76e50.png)

Expected result: Consistent ownership

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 38.2 - Main action has real I/O

What to do: Implement domain/service/persistence before decorative monitors or chart screens.

![Expected result](images/e577edd01b99db3f8c5f2c2f416d4bcdc401f7b7eeaf131099e3b323e9c3fd0a.png)

Expected result: Main action has real I/O

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 38.3 - Loading / failure truthful

What to do: Use LessonState for UI-state composition, RunTimeline for real events and the current motion wrappers for accessible transitions.

![Expected result](images/65d5f2d5d83982a4f477a2520c2b7c8d97b902d5e88455519d64aaf0dfa8e7df.png)

Expected result: Loading / failure truthful

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 38.4 - No false working feature

What to do: Keep BUILD NEXT screens hidden or explicitly unavailable until their main action works.

![Expected result](images/69d75767391227a8ca59fd0bbddd51851eb395a52561dc423e824ba7a29ca89c.png)

Expected result: No false working feature

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 38.5 - Same actions remain usable

What to do: For every screen verify loading/empty/error/offline/success, ownership, keyboard, small width, large text and reduced motion.

![Expected result](images/d3526792f52c5ccba1ca87ba08d0e50e47f7cdf87cd5dc9f1c8b3c5e1e9b464b.png)

Expected result: Same actions remain usable

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does creating a screen route complete a feature?

- [ ] A. Only if all buttons are visible

- [ ] B. No, it also needs behavior, persistence, permission and tests

- [ ] C. Yes, if it has a premium design

Hint: Use the BUILD NEXT labels and preserve them in your own feature report.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/38

## Answer - read after trying

Correct answer: B

A complete interface depends on real domain behavior and honest error/permission states.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

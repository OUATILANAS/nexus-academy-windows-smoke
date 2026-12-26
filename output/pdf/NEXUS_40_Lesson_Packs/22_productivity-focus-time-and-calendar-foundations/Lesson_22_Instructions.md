Lesson 22 of 40 | OPTIONAL EXTENSION LAB

# Productivity, focus time and calendar foundations

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Calculate a 25-minute focus interval from timezone-aware start/end timestamps and explain recurrence boundaries.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the productivity lesson. Separate due dates from calendar times and time zones.

### Action 2

Calculate focus time from saved start, pause and end times, not animation frames.

### Action 3

Preview important calendar changes before applying them. Run repeating schedules on the backend and prevent duplicates.

## The matching code ZIP

Open Lesson_22_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/experience.py

project_reference/apps/flutter_app/lib/features/productivity/tasks_page.dart

project_reference/apps/flutter_app/lib/features/productivity/projects_page.dart

## A small code example

### Code - Timezone-aware focus calculation

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
def elapsed_seconds(start: datetime, end: datetime) -> int:
    if start.tzinfo is None or end.tzinfo is None or end < start:
        raise ValueError("Ordered timezone-aware instants required")
    return int(
        (end.astimezone(timezone.utc) - start.astimezone(timezone.utc)).total_seconds()
    )
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
elapsed_seconds(start, start + timedelta(minutes=25)) == 1500
```

Expected result for timezone-aware timestamps. A focus layout alone does not implement calendar, habits or durable focus history.

### What should work now

- [ ] Run the elapsed_seconds fixture

- [ ] Reject naive or reversed instants

- [ ] Describe date-only tasks separately from scheduled events

## Common mistakes

- [ ] Calendar approval, DST and recurrence still need dedicated persistent models.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Measure focus time correctly

- [ ] Run the elapsed_seconds fixture

- [ ] Reject naive or reversed instants

- [ ] Describe date-only tasks separately from scheduled events

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 22.1 - Timezone meaning is clear

What to do: Separate date-only task deadlines from timezone-aware scheduled instants.

![Expected result](images/cd4328aafb79732d831811c3acb444b55c912bbbd356a9de7395971638f56602.png)

Expected result: Timezone meaning is clear

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 22.2 - Duration survives reload

What to do: Compute focus duration from persisted start/end/pause timestamps, not animation ticks.

![Expected result](images/a3e787ae61d0d87b6350987b36c294ad462c4078793a497553c2b3c2de0aa2a4.png)

Expected result: Duration survives reload

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 22.3 - Invalid edit rejected

What to do: Validate project/task dependencies, subtask cycles and expected versions.

![Expected result](images/c1087e6bf70146d5213e5d9c0abe4b4091ad65518aac04a1049b303df50f8320.png)

Expected result: Invalid edit rejected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 22.4 - Consequential write explicit

What to do: For calendar changes show a diff/approval before committing consequential or external operations.

![Expected result](images/650ed0cd2a54935696171fb16540090a0e31ad377b0d81d8e956a9cb9e8481e2.png)

Expected result: Consequential write explicit

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 22.5 - No duplicate occurrence

What to do: Run recurrence/scheduling on the backend with deduplication keys and explicit timezone/DST policy.

![Expected result](images/3735a655bc267ca65500ad2de98a79183ea68793020ab76ff18e629ef278f2b7.png)

Expected result: No duplicate occurrence

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Why not use animation ticks as the focus timer truth?

- [ ] A. Ticks are always perfectly durable

- [ ] B. An animation controller stores the database time

- [ ] C. App suspension and scheduling can drop ticks

Hint: Calendar approval, DST and recurrence still need dedicated persistent models.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/22

## Answer - read after trying

Correct answer: C

Persisted timestamps let a timer recover accurately after suspension or restart.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

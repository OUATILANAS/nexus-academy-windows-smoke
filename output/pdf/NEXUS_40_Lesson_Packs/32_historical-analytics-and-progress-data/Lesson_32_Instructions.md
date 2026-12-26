Lesson 32 of 40 | OPTIONAL EXTENSION LAB

# Historical analytics and progress data

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Aggregate fixture completion events in a stated date range and explain what the count actually measures.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the analytics lesson. Record real completion, focus and usage events after saves succeed.

### Action 2

Choose a workspace and date range. Ignore duplicate events and explain what each chart counts.

### Action 3

Use real results and provide a table. Mark missing or estimated data clearly.

## The matching code ZIP

Open Lesson_32_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/experience.py

project_reference/apps/flutter_app/lib/shared/motion/components.dart

## A small code example

### Code - TaskEvent and daily UTC completion aggregation

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
@dataclass(frozen=True)
class TaskEvent:
    workspace: str
    task: str
    status: str
    at: datetime


def completions(
    events: list[TaskEvent], workspace: str, start: datetime, end: datetime
) -> dict[str, int]:
    if (
        start.tzinfo is None
        or end.tzinfo is None
        or end <= start
        or any(e.at.tzinfo is None for e in events)
    ):
        raise ValueError("Ordered timezone-aware range required")
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
{"2026-01-01":1}
```

Expected UTC aggregate in the supplied completion-event fixture after duplicate/foreign events are excluded. The app does not yet provide historical analytics charts.

### What should work now

- [ ] Exclude foreign workspace events

- [ ] Deduplicate repeated event identities

- [ ] Distinguish transitions from unique completed tasks

## Common mistakes

- [ ] The lesson groups UTC dates; production reporting needs an explicit timezone and stable event IDs.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Calculate an honest productivity report

- [ ] Exclude foreign workspace events

- [ ] Deduplicate repeated event identities

- [ ] Distinguish transitions from unique completed tasks

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 32.1 - Historical fact recorded

What to do: Record real status/focus/run/usage events when transactions commit.

![Expected result](images/def4f85236c5c3bb0ebe99b222b3dcfcc637699ef280cbd2984e25c27a1ed7fe.png)

Expected result: Historical fact recorded

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 32.2 - Correct interval selected

What to do: Query an explicit timezone-aware range and workspace; distinguish task completions from unique tasks or current completed state.

![Expected result](images/8ee0c4a936d270cf6e8e2b0d6dff15f28a35fc560f0a1c68c401eda0e2aadf8c.png)

Expected result: Correct interval selected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 32.3 - Counts are not inflated

What to do: Deduplicate events by stable identity and document aggregation semantics.

![Expected result](images/d352e0e2622bc15d0ceeb4ca8612817d688d51f85e64c91f19e27254d53414a7.png)

Expected result: Counts are not inflated

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 32.4 - Actual values accessible

What to do: Animate transitions between actual aggregate results with accessible data tables.

![Expected result](images/38ddb1d67bde0fd3775383980c8096f813ed6137af7a49cfe232be9e0fad30ad.png)

Expected result: Actual values accessible

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 32.5 - No invented spending trend

What to do: Use the spending ledger for known/estimated costs; show unavailable data rather than inventing trends.

![Expected result](images/dc656aa8a691197542227ab09eb064d19082ec59112a61b0ec480537c790115a.png)

Expected result: No invented spending trend

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Can today's dashboard snapshot establish historical trends?

- [ ] A. Only if the sample size is large

- [ ] B. No, history requires stored events

- [ ] C. Yes, by drawing a line chart

Hint: The lesson groups UTC dates; production reporting needs an explicit timezone and stable event IDs.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/32

## Answer - read after trying

Correct answer: B

Charts cannot reconstruct events that were never recorded.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

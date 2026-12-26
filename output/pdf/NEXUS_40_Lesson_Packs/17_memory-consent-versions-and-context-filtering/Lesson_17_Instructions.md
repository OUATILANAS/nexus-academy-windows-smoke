Lesson 17 of 40 | OPTIONAL EXTENSION LAB

# Memory consent, versions and context filtering

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run the memory tests and build a context containing only permitted active facts.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the memory lesson files. Find consent, expiry, enabled state and version fields.

### Action 2

Check that disabled, expired or unauthorized memories are excluded before AI context is built.

### Action 3

Show the user which memories will be used. Deleting a memory must remove it from indexes and future context too.

## The matching code ZIP

Open Lesson_17_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/memory.py

project_reference/apps/flutter_app/lib/features/knowledge/entries_page.dart

## A small code example

### Code - memory.py - complete pure policy lesson

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"Tutorial: explicit consent/version/retrieval rules; no automatic extraction."

from dataclasses import dataclass, replace


@dataclass(frozen=True)
class Memory:
    id: str
    workspace: str
    text: str
    version: int = 1
    enabled: bool = True
    expires_at: float | None = None
    sensitive: bool = False


def revise(memory: Memory, workspace: str, expected: int, text: str) -> Memory:
    if memory.workspace != workspace:
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/b5a0b4b7dfcd9742c8177f17206b5f7e8e0ddd3e0b96842bd705158f0737feb1.png)

Actual explicit-memory editor in the baseline. The new policy code does not automatically implement extraction, expiry UI or semantic retrieval.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Active owned memory: included
Disabled / expired / foreign memory: excluded
Sensitive memory without consent: excluded
Stale version edit: conflict
```

Expected policy-test outcomes. The current app screenshot shows explicit memory CRUD only; automatic extraction/retrieval is still an extension.

### What should work now

- [ ] Exclude disabled and expired records

- [ ] Exclude foreign workspace and unapproved sensitive facts

- [ ] Reject an edit with a stale memory version

## Common mistakes

- [ ] The pure policy lesson does not implement automatic extraction or a persistent semantic index.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Keep memory under user control

- [ ] Exclude disabled and expired records

- [ ] Exclude foreign workspace and unapproved sensitive facts

- [ ] Reject an edit with a stale memory version

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 17.1 - User can inspect it

What to do: Persist a memory with provenance, scope, enabled state, expiry, sensitivity and consent policy.

![Expected result](images/7bb56b18ee46d17a4eb46f28ae94e4e578a0983f5883fc39d5fa28c73031a4b1.png)

Expected result: User can inspect it

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 17.2 - Conflict is visible

What to do: Use immutable version snapshots and require expected version on edits.

![Expected result](images/e3e91cf9ca3be5a3340c940fb1d234c0e2dc251b6891a510d99315d69026e53f.png)

Expected result: Conflict is visible

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 17.3 - Disabled memory excluded

What to do: Filter workspace/enabled/expiry/sensitive-consent before ranking or building model context.

![Expected result](images/071db9f63c0faf6fb5b70abe8124ca2c962e4b1a84ce20ce10547539cf1b97d6.png)

Expected result: Disabled memory excluded

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 17.4 - No silent extraction

What to do: Keep a visible preview of included memories and reject silent automatic sensitive extraction.

![Expected result](images/103beded9a1b291c786023875050d16498156194d7c897af6e5949d59b6f7d7d.png)

Expected result: No silent extraction

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 17.5 - Memory stops being used

What to do: Disable/delete must remove derived index/cache/context use, not only hide a row.

![Expected result](images/815a6fe3ff2e027bdf44227eae8762af7013e6b38fafc7538fe14174c515c575.png)

Expected result: Memory stops being used

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Should a disabled memory remain in the next model context?

- [ ] A. Only in a longer prompt

- [ ] B. No, it must be excluded from retrieval and derived context

- [ ] C. Yes, if it has a high score

Hint: The pure policy lesson does not implement automatic extraction or a persistent semantic index.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/17

## Answer - read after trying

Correct answer: B

Disabling memory must affect actual context use and indexes, not just visible UI.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

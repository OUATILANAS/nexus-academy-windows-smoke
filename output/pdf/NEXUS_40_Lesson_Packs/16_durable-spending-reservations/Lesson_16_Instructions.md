Lesson 16 of 40 | OPTIONAL EXTENSION LAB

# Durable spending reservations

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run the budget tests and explain duplicate reservation, settlement and uncertain billed usage.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open budgets.py. Find how the lesson stores costs as whole micro-units.

### Action 2

Follow a run: reserve its maximum allowed cost, then settle the known final usage once.

### Action 3

Test duplicate runs and timeouts. Unknown usage needs review, not an automatic assumption that it was free.

## The matching code ZIP

Open Lesson_16_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/budgets.py

code_examples/python/test_lessons.py

## A small code example

### Code - budgets.py - complete SQLite teaching implementation

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"Tutorial: atomic SQLite reservations, not provider billing reconciliation."

import sqlite3


def initialize(db: sqlite3.Connection) -> None:
    db.executescript("""
        CREATE TABLE IF NOT EXISTS wallet(
          owner TEXT PRIMARY KEY, available INTEGER NOT NULL CHECK(available>=0));
        CREATE TABLE IF NOT EXISTS reservation(
          run TEXT PRIMARY KEY, owner TEXT NOT NULL,
          amount INTEGER NOT NULL, actual INTEGER);
    """)


def reserve(db: sqlite3.Connection, owner: str, run: str, amount: int) -> bool:
    if amount <= 0:
        raise ValueError("Positive micro-unit reservation required")
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Starting allowance: 100
Reserve 60  >  available 40
Settle actual 20  >  available 80
Repeat same settlement  >  available remains 80
```

Expected integer micro-unit accounting for the provided budget fixture; no paid provider call is made.

### What should work now

- [ ] Verify insufficient funds prevents reservation

- [ ] Verify duplicate run/amount is idempotent

- [ ] Verify conflicting settlement is rejected

## Common mistakes

- [ ] The lesson uses integer micro-units and SQLite; multi-worker production needs real transactional integration.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Reserve before spending

- [ ] Verify insufficient funds prevents reservation

- [ ] Verify duplicate run/amount is idempotent

- [ ] Verify conflicting settlement is rejected

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 16.1 - No floating-point money

What to do: Represent money as integer micro-units rather than floating-point currency.

![Expected result](images/2699d8403f90a6c7c6058438f2bb835d39491a40ffba74df72280688ad6c2f1a.png)

Expected result: No floating-point money

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 16.2 - Worst-case amount held

What to do: Reserve the worst-case allowed estimate before dispatch with a unique run ID.

![Expected result](images/5f487d74101b01ae085b37bc47f385fafd06a9fafe63196d37421104a2c64578.png)

Expected result: Worst-case amount held

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 16.3 - No double reservation

What to do: Deduct allowance atomically and bind idempotency to owner plus amount.

![Expected result](images/a594902800d47ab8208882e5901493c40096147913df14234a2b0398244b11d5.png)

Expected result: No double reservation

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 16.4 - Unused reserve returned

What to do: On known completion settle actual usage once and return unused allowance.

![Expected result](images/fe1d061271fa6e58b881883dde775dcaffe536738c4eee4dc3a35b69d7530ae4.png)

Expected result: Unused reserve returned

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 16.5 - Cancellation not assumed free

What to do: On timeout/unknown provider usage leave a reconciliation state; do not assume cancellation was free.

![Expected result](images/ced402a4862292eae1f4a0f16ee37cb9aa57d7c910dbee977e0effac92704958.png)

Expected result: Cancellation not assumed free

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What should uncertain provider usage after timeout trigger?

- [ ] A. An automatic full refund

- [ ] B. Unlimited retries

- [ ] C. Reconciliation, not an assumption of zero cost

Hint: The lesson uses integer micro-units and SQLite; multi-worker production needs real transactional integration.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/16

## Answer - read after trying

Correct answer: C

A cancelled transport may still incur provider cost. Durable accounting must reconcile uncertainty.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

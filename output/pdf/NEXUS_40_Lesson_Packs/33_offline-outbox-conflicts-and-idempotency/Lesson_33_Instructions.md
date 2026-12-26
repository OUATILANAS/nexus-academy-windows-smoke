Lesson 33 of 40 | OPTIONAL EXTENSION LAB

# Offline outbox, conflicts and idempotency

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Apply a mutation twice, then change its payload and base version and compare the results.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the offline lesson. Store pending edits with the server version they started from.

### Action 2

Send each change with a unique request key. Reject stale edits and reused keys with different content.

### Action 3

Let users resolve conflicts. Stop sync when access is lost and keep each account's cache separate.

## The matching code ZIP

Open Lesson_33_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/offline.py

code_examples/python/test_lessons.py

## A small code example

### Code - offline.py - complete single-process transaction lesson

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"""Tutorial idempotent compare-and-swap sync transaction in one process."""

import threading
from dataclasses import dataclass


@dataclass(frozen=True)
class Mutation:
    key: str
    workspace: str
    record: str
    version: int
    text: str


class SyncStore:
    def __init__(self):
        self.records: dict[tuple[str, str], tuple[int, str]] = {}
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Apply key k, base version 0  >  version 1
Replay identical key/payload  >  version 1
Same key, changed payload  >  rejected
New key with stale base version  >  conflict
```

Expected in-memory sync-store fixture. Real offline storage, outbox, tombstones and cursor recovery remain to implement.

### What should work now

- [ ] Verify identical delivery is idempotent

- [ ] Reject a reused key with different data

- [ ] Reject stale and foreign-workspace writes

## Common mistakes

- [ ] The teaching store is in-memory; add durable outbox, cursor, tombstones and account partitioning.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Resolve an offline write conflict

- [ ] Verify identical delivery is idempotent

- [ ] Reject a reused key with different data

- [ ] Reject stale and foreign-workspace writes

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 33.1 - Resume state is defined

What to do: Define cached entities, server version, pending mutations, cursor and tombstones.

![Expected result](images/e951e83953dbe5ba8a8aa2355bb06fb485348b9791b25784d8072bd3b3f542ff.png)

Expected result: Resume state is defined

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 33.2 - Stable replay contract

What to do: Send an idempotency key plus exact payload/base version for each local mutation.

![Expected result](images/124489ed8ae9b250162d8ee4836565018880ca24652deed7b06911e20ec79b71.png)

Expected result: Stable replay contract

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 33.3 - Stale / changed-key rejected

What to do: Authorize workspace and atomically reject stale versions or changed payload reuse.

![Expected result](images/b34162378352c8a7ae1f7490c5c7d079f366a41a730bfde28b8faa5cf00023ee.png)

Expected result: Stale / changed-key rejected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 33.4 - Cursor advances after commit

What to do: Pull paginated changes and advance cursor only after local commit.

![Expected result](images/3020b5937c71a317ab701c5c60de25babb41c7be6419ba04a5db33c505386706.png)

Expected result: Cursor advances after commit

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 33.5 - Stop unauthorized sync

What to do: Show a conflict merge/choose UI; stop sync on permission loss and partition cache by account.

![Expected result](images/ade8b0f8f21c49f38fb3a97ebc9f1df3c8af073f776ee26e5043bc6dda31f314.png)

Expected result: Stop unauthorized sync

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

May an offline note conflict silently overwrite newer server text?

- [ ] A. No, present a merge or choose workflow

- [ ] B. Yes, if the device is newer

- [ ] C. Yes, after a network retry

Hint: The teaching store is in-memory; add durable outbox, cursor, tombstones and account partitioning.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/33

## Answer - read after trying

Correct answer: A

Sync must preserve authored work and make conflict resolution explicit.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

Lesson 05 of 40 | CORE PATH

# Authorized repositories and versioned tasks

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Use the existing tests to confirm that another account cannot attach or modify your workspace records.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open repository.py. Find the check that the user owns the workspace.

### Action 2

Follow a task update. Check its project belongs to the same workspace, and an old version returns error 409.

### Action 3

Complete a task in the app. Show the new status only after the server confirms the save. Compare the before/after images.

## The matching code ZIP

Open Lesson_05_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/api/repository.py

project_reference/services/api/main.py

project_reference/services/api/schemas.py

## A small code example

### Code - repository.py - complete existing module

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
from fastapi import HTTPException
from sqlalchemy import select

from .models import Audit, Workspace


class WorkspaceRepository:
    def __init__(self, db, owner_id):
        self.db = db
        self.owner_id = owner_id

    def require(self, workspace_id):
        workspace = self.db.scalar(
            select(Workspace).where(
                Workspace.id == workspace_id, Workspace.owner_id == self.owner_id
            )
        )
        if workspace is None:
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/a6270cdde90919ad39b86ba09951d9c23d9036047d0f478252eed2f8ca9b9ab1.png)

Actual app, Open filter: the launch checklist task has not been completed.

### Result image 2 - Actual app screenshot

![Expected result](images/591782f99c34532fb95b6827d34fc7f11c9d9be0ec5348e3e251ffa0655d5ee9.png)

Actual app, Completed filter: the task is checked and struck through after a successful server write.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
{"status":"done","version":2}
```

Selected fields from a successful status update, assuming the task started at version 1. A stale write should return HTTP 409.

### What should work now

- [ ] Find require and record in the repository

- [ ] Identify the cross-workspace project check

- [ ] Verify a stale task write leaves the original state unchanged

## Common mistakes

- [ ] Do not move a failed or stale write into Done.

- [ ] Always pass the expected server version and check workspace ownership.

## Challenge to finish this lesson

### Prove workspace isolation

- [ ] Find require and record in the repository

- [ ] Identify the cross-workspace project check

- [ ] Verify a stale task write leaves the original state unchanged

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 05.1 - Authenticated owner

What to do: Resolve the current authenticated user using the existing dependency.

![Expected result](images/04676ddd631ba51915733aa9224fa85ec8967a08d84f5fe609af0379dbd6c8bc.png)

Expected result: Authenticated owner

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 05.2 - Missing / foreign: 404

What to do: Require ownership of the workspace before loading any resource. Keep 404 behavior consistent for foreign/missing records.

![Expected result](images/614dab846791a2c1f79f9eefe32bd497b92e99624462ea8908dc2b7af1d30809.png)

Expected result: Missing / foreign: 404

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 05.3 - Foreign project: 404

What to do: Validate task input and verify an optional project belongs to the same workspace.

![Expected result](images/860c820e7f3f1fc575bb7b7cc1f16ecfc2d639233e53b9f48886eb39783cf473.png)

Expected result: Foreign project: 404

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 05.4 - Task v2 or HTTP 409

What to do: Apply compare-and-swap version updates; return 409 if another client already changed the task.

![Expected result](images/4d7eb468a7fe4ac93eb502c9ae3a486d6fd0c7dca3e7d6a8574ee7b584919663.png)

Expected result: Task v2 or HTTP 409

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 05.5 - All views agree

What to do: Update audit records and refresh shared client data only after a successful commit.

![Expected result](images/a415c560c42f3ec6d86a130e7f7c03dd0db21a72c3c10bc26cb8b5a51a515bae.png)

Expected result: All views agree

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does a client-selected workspace ID establish permission?

- [ ] A. Only if the ID is a UUID

- [ ] B. No, the server must resolve ownership

- [ ] C. Yes, because the UI only shows owned IDs

Hint: Use two disposable accounts when manually checking isolation.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/5

## Answer - read after trying

Correct answer: B

A valid identifier is not proof of authorization. Every resource must be scoped server-side.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

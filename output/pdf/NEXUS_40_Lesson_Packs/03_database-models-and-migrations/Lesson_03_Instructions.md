Lesson 03 of 40 | CORE PATH

# Database models and migrations

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Draw the Project-to-Task relationship and identify the version column and its role in conflict detection.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open models.py in the reference files. Find the fields that connect tasks, projects and workspaces.

### Action 2

Find the version field: it prevents old edits from overwriting new ones. If you change fields, create and review a database migration using the guide commands.

### Action 3

Test migrations on a fresh database. Check that records can only be loaded from the signed-in user's workspace.

## The matching code ZIP

Open Lesson_03_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/api/models.py

project_reference/services/api/database.py

project_reference/alembic.ini

project_reference/infrastructure/database/env.py

project_reference/infrastructure/database/versions/afbf4e04e4db_initial_workspace_foundation.py

## A small code example

### Code - models.py - Project and Task excerpts

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
class Project(Base):
    __tablename__ = "projects"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uid)
    workspace_id: Mapped[str] = mapped_column(
        ForeignKey("workspaces.id", ondelete="CASCADE"), index=True
    )
    title: Mapped[str] = mapped_column(String(160))
    description: Mapped[str] = mapped_column(Text, default="")
    color: Mapped[str] = mapped_column(String(20), default="mint")


class Task(Base):
    __tablename__ = "tasks"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uid)
    workspace_id: Mapped[str] = mapped_column(
        ForeignKey("workspaces.id", ondelete="CASCADE"), index=True
    )
    project_id: Mapped[str | None] = mapped_column(
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
No new upgrade operations detected.
```

Expected Alembic check line after upgrading an isolated database. This line was observed during the new screenshot session.

### What should work now

- [ ] Locate the workspace foreign keys in models.py

- [ ] Run migrations against a disposable database

- [ ] Explain how a stale expected version is rejected

## Common mistakes

- [ ] Inspect the task patch route and the conditional SQL update.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Trace a real task through persistence

- [ ] Locate the workspace foreign keys in models.py

- [ ] Run migrations against a disposable database

- [ ] Explain how a stale expected version is rejected

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 03.1 - Records share scope

What to do: Keep UUID string IDs, enforce workspace foreign keys and define indexes/constraints before writing UI.

![Expected result](images/b5d3dad2c48231b6e338f9669e8d0f6317b5ee769e982e8d71d9c49ca8ff677e.png)

Expected result: Records share scope

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 03.2 - Version required

What to do: Add a version to editable records and a typed schema for every mutation.

![Expected result](images/d5a1ecf5bdf12730a17eab421345d6a8550a888eee5c4f074c6d246caf71e2f1.png)

Expected result: Version required

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 03.3 - Fresh database matches

What to do: Generate a reviewed Alembic migration for each persistent shape change, test a fresh database and a representative upgrade.

![Expected result](images/660d0e435b96a06d87c2dc3d542d9c499456fc85a569e10079a5e849c7a9d5f6.png)

Expected result: Fresh database matches

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 03.4 - No startup create_all

What to do: Use one migration actor per release. Do not call create_all on production startup.

![Expected result](images/73f4a25dcf22e70fc8a0401ba846f5154142768fc3dc9cb2e733915844351a86.png)

Expected result: No startup create_all

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 03.5 - Foreign record denied

What to do: Query foreign keys only inside the authorized workspace; UI-selected IDs are not trust boundaries.

![Expected result](images/75b590fa5dd6a5df05903f0ab9c5b0f8633f8c9e437752f1f7a1e901b2fbf48f.png)

Expected result: Foreign record denied

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What should a stale edit produce?

- [ ] A. A 409 conflict requiring reconciliation

- [ ] B. A silent overwrite

- [ ] C. A second duplicate task

Hint: Inspect the task patch route and the conditional SQL update.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/3

## Answer - read after trying

Correct answer: A

Optimistic versions protect concurrent edits from silently replacing newer data.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

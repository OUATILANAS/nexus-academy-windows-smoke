Lesson 34 of 40 | CORE PATH

# Privacy export, account deletion and audit

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Inspect complete export and explicit deletion confirmation using only a disposable demo account.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the privacy lesson. Export all owned records, excluding secrets.

### Action 2

Require the specified confirmation and password before deleting an account.

### Action 3

Delete related records and jobs too. Explain backup retention separately.

## The matching code ZIP

Open Lesson_34_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/api/main.py

project_reference/services/api/schemas.py

project_reference/apps/flutter_app/lib/features/settings/settings_page.dart

## A small code example

### Code - main.py - existing complete export/deletion excerpts

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
@app.get("/api/v1/workspaces/{wid}/export")
def export(wid: str, r=Depends(repo)):
    workspace = r.require(wid)
    data = {"workspace": serialize(workspace)}
    # Export is complete, unlike the bounded UI snapshot. Never silently truncate user data.
    for model, name in [
        (Project, "projects"),
        (Task, "tasks"),
        (Entry, "entries"),
        (Conversation, "conversations"),
        (Audit, "audit_events"),
    ]:
        data[name] = [
            serialize(item)
            for item in r.db.scalars(select(model).where(model.workspace_id == wid))
        ]
    data["messages"] = [
        serialize(m)
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/ac216837823ccead97d179357773015e22076718d425d1703d85dfbaa52404b6.png)

Actual settings after scrolling to export/audit controls. Account deletion and retention need their documented confirmations and limits.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Export: complete owned collections, format_version 1
Deletion: explicit confirmation + password where required
Foreign workspace export: denied
```

Expected privacy behavior. Use only a disposable demo account for destructive tests; backup retention is separate.

### What should work now

- [ ] Explain why export must not reuse a capped snapshot

- [ ] Identify the literal deletion confirmation

- [ ] Describe backup retention separately from live deletion

## Common mistakes

- [ ] Do not use a capped dashboard snapshot as the complete export.

- [ ] Live database deletion does not establish backup/provider deletion.

## Challenge to finish this lesson

### Export complete data and delete deliberately

- [ ] Explain why export must not reuse a capped snapshot

- [ ] Identify the literal deletion confirmation

- [ ] Describe backup retention separately from live deletion

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 34.1 - Complete JSON snapshot

What to do: Export complete owned collections rather than the capped dashboard snapshot.

![Expected result](images/d88c99357aaee088cd6077fc41e60b0c03d5f5930f4453e8682f7e014192c2c3.png)

Expected result: Complete JSON snapshot

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 34.2 - Version and provenance

What to do: Include format/version/provenance and never export stored integration credentials.

![Expected result](images/71032c779a317d7f88bea1d4a7a624c62068ad11a594cdbe8f4e130ad612b239.png)

Expected result: Version and provenance

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 34.3 - Accidental deletion denied

What to do: Authenticate deletion, require the literal confirmation and password where applicable.

![Expected result](images/58ee9329f234c666639ae3fdf97e75c45abe5019e31a5e03ec968fcf7dc5ed99.png)

Expected result: Accidental deletion denied

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 34.4 - Other accounts remain

What to do: Use transactional cascades and cancel jobs; extend deletion to objects/vectors/caches as those modules land.

![Expected result](images/eeb9f7e3b522ce7d69a379785f85a0259bbe2f4ab85793dc26ccd3895b56e547.png)

Expected result: Other accounts remain

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 34.5 - Limits stated accurately

What to do: Document backup/provider retention separately and keep only policy-allowed audit metadata.

![Expected result](images/ab4094010d62147c2c4c9cbd14c119d22efad35981680cad0b4c26a88dcb91c0.png)

Expected result: Limits stated accurately

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does deleting live database records prove backup copies are gone?

- [ ] A. Yes, cascades remove every backup

- [ ] B. Only after the browser reloads

- [ ] C. No, backup retention is an operator responsibility

Hint: Do not delete an account containing work you need for the course.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/34

## Answer - read after trying

Correct answer: C

Deletion scope must describe actual storage and retention, including future objects, vectors and external providers.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

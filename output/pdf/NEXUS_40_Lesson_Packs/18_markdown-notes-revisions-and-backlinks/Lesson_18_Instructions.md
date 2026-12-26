Lesson 18 of 40 | CORE PATH

# Markdown notes, revisions and backlinks

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Create a long note, edit it, expand/collapse it and confirm stored content remains intact.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the notes code. Keep the original note text as Markdown.

### Action 2

Create and edit a note through the existing save and version checks.

### Action 3

Add stored revisions before offering Restore, and stored links before claiming backlinks work.

## The matching code ZIP

Open Lesson_18_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/api/main.py

project_reference/services/api/schemas.py

project_reference/apps/flutter_app/lib/features/knowledge/entries_page.dart

## A small code example

### Code - main.py - current entry create/update excerpts

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
@app.post("/api/v1/workspaces/{wid}/entries", status_code=201)
def create_entry(wid: str, data: EntryInput, r=Depends(repo)):
    r.require(wid)
    item = Entry(workspace_id=wid, **data.model_dump())
    r.db.add(item)
    r.db.flush()
    r.audit(wid, f"{data.kind}.created_by_user", item.id)
    r.db.commit()
    return serialize(item)


@app.patch("/api/v1/workspaces/{wid}/entries/{eid}")
def update_entry(wid: str, eid: str, data: EntryPatch, r=Depends(repo)):
    item = r.record(Entry, wid, eid)
    if data.kind != item.kind:
        raise HTTPException(422, "Entry kind cannot be changed")
    changed = r.db.execute(
        update(Entry)
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/4565caf2de69c7d267d01a5ac6488af385a3e27e8ffd12dc708c20cf45754b13.png)

Actual app notes stored in the isolated demo.

### Result image 2 - Actual app screenshot

![Expected result](images/2b037cdccbd14074df30f606c501c37857f591cb0494003e90cf098282fd4bd0.png)

Actual previously recorded app note expansion. This is a separate demo record, not a before/after comparison with the first screenshot.

### What should work now

- [ ] Reload the edited Markdown

- [ ] Check the preview does not truncate stored content

- [ ] Confirm a stale edit returns a conflict

## Common mistakes

- [ ] Do not truncate stored Markdown when collapsing a preview.

- [ ] A numeric concurrency version is not a full note-history archive.

## Challenge to finish this lesson

### Edit Markdown without silent data loss

- [ ] Reload the edited Markdown

- [ ] Check the preview does not truncate stored content

- [ ] Confirm a stale edit returns a conflict

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 18.1 - Canonical note source

What to do: Keep Markdown as canonical source and validate title/content/kind.

![Expected result](images/746f79977d3b4059d5db665831f202fe1359df27d67f52f6c90e2bebc2bc4576.png)

Expected result: Canonical note source

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 18.2 - Confirmed new version

What to do: Use the existing create/update repository flow and optimistic versions.

![Expected result](images/931d07a286bac0d573eeed25b02821e00b562689b6ef14df973cbad1a6d3791a.png)

Expected result: Confirmed new version

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 18.3 - Full saved text unchanged

What to do: Render with the bundled Markdown component; preserve full content when animating a preview.

![Expected result](images/707fc4300fb3546e70a16116677483c7a151240fdb0992432e5b0cbe13932362.png)

Expected result: Full saved text unchanged

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 18.4 - No invented revision history

What to do: Add entry_versions before claiming history/restore, and persisted link IDs before claiming backlinks.

![Expected result](images/0f9453b0650d5bdbfe55cdd2df6c16edde430ab6605ecc86ab24534ae54490ef.png)

Expected result: No invented revision history

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 18.5 - Foreign note inaccessible

What to do: Apply workspace scope to search, versions and link resolution.

![Expected result](images/10fdfe32f96b71f0779e3c19a2f1c6a4b989e863bfa5ff2c9799f64e91174550.png)

Expected result: Foreign note inaccessible

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What is required before claiming note version history?

- [ ] A. Persistent revision snapshots and restore behavior

- [ ] B. An animation showing old text

- [ ] C. Only a numeric version column

Hint: Persist link targets before advertising backlinks.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/18

## Answer - read after trying

Correct answer: A

A concurrency version counter is not a complete history of prior content.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

Lesson 31 of 40 | CORE PATH

# Deterministic commands and scoped search

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Parse create task: Read and verify the result is a proposal, not a saved task.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the command lesson. Keep searching separate from actions that change data.

### Action 2

Turn a command into an editable preview, then validate it.

### Action 3

Ask for approval for important changes. Cancel stale searches and keep keyboard selection working.

## The matching code ZIP

Open Lesson_31_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/experience.py

project_reference/services/api/main.py

project_reference/apps/flutter_app/lib/app/shell.dart

## A small code example

### Code - parse_command - complete intentionally narrow parser

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
def parse_command(text: str) -> dict | None:
    match = re.fullmatch(r"create task:\s*(.{1,240})", text.strip(), re.I)
    if match:
        title = match.group(1).strip()
        if title:
            return {"action": "task.create", "title": title, "requires_preview": True}
    return None
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/d0700dab7dcbe105c0b74e85e3fe75859d5a8a41335b8823038c77927545663d.png)

Actual authorized workspace search for launch. Natural-language action execution is still an extension.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
{"action":"task.create","title":"Read","requires_preview":true}
```

Expected proposal from parse_command("create task: Read"). It is not yet a saved task; the real command palette currently supports search/navigation.

### What should work now

- [ ] Accept the documented deterministic syntax

- [ ] Reject unrelated destructive text

- [ ] Identify the repository/policy path used after confirmation

## Common mistakes

- [ ] Existing palette search/navigation is separate from new action execution.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Preview a command before execution

- [ ] Accept the documented deterministic syntax

- [ ] Reject unrelated destructive text

- [ ] Identify the repository/policy path used after confirmation

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 31.1 - Search does not mutate

What to do: Keep literal record search separate from commands that mutate state.

![Expected result](images/fa89d89b6a3232ce3b6b361c2f29794e7916c2c3fcaf6c5f6776bbea4278bd3e.png)

Expected result: Search does not mutate

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 31.2 - Preview before save

What to do: Parse clear deterministic syntax into a typed proposal and show an editable preview.

![Expected result](images/c71e72ea12782a161c1d18a6fe00572da4456f032e40f59d46ceda1755beb4a1.png)

Expected result: Preview before save

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 31.3 - Unsupported action rejected

What to do: If AI interpretation is used, validate the proposed action against the same schema/policy.

![Expected result](images/79dd4def0745484716a9997292334e392f3a959bc0a270cb51b9e49a1510f9a7.png)

Expected result: Unsupported action rejected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 31.4 - No direct model execution

What to do: Route consequential operations through approval; never execute a command simply because a model emitted it.

![Expected result](images/3e9c717f90d9bc173e233717ee81b3142223f18b1c7f634a87e98f6a7d26ffc6.png)

Expected result: No direct model execution

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 31.5 - Latest results keep focus

What to do: Cancel stale search requests and retain keyboard/focus behavior in the command palette.

![Expected result](images/a8c041e0fb4209da446759db006e1907961d3b6b4107261367406af6b8b6730d.png)

Expected result: Latest results keep focus

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Should AI interpretation directly commit a consequential action?

- [ ] A. Yes, if output is valid JSON

- [ ] B. Only if the animation completes

- [ ] C. No, validate and preview through the normal policy path

Hint: Existing palette search/navigation is separate from new action execution.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/31

## Answer - read after trying

Correct answer: C

Typed output is still an untrusted proposal requiring authorization and any necessary approval.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

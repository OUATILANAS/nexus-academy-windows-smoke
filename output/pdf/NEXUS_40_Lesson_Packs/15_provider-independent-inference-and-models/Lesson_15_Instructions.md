Lesson 15 of 40 | CORE PATH

# Provider-independent inference and models

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Inspect the secret-free model catalog and identify the server-only allowlists and cloud opt-in.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open providers.py. Compare the shared provider interface with the demo implementation.

### Action 2

Use the demo provider to test without a paid API key.

### Action 3

Keep keys on the server. Let users choose local or cloud; never silently switch their data to cloud.

## The matching code ZIP

Open Lesson_15_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/ai_engine/providers.py

project_reference/services/api/tests/test_providers.py

project_reference/.env.example

## A small code example

### Code - providers.py - protocol and deterministic implementation excerpts

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
class AIProvider(Protocol):
    async def stream(self, messages: list[dict], context: dict) -> AsyncIterator[str]: ...


class DemoProvider:
    async def stream(self, messages, context):
        tasks = [t for t in context.get("tasks", []) if t["status"] != "done"]
        prompt = messages[-1]["content"].lower()
        if any(word in prompt for word in ["plan", "today", "priorit", "task", "day"]):
            lines = [
                "### A little clarity for your day",
                "",
                (
                    "Start with one meaningful outcome. Here is an example plan b"
                    "ased on your open tasks:"
                ),
                "",
            ]
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/2baeec325673da5d7208422525cb847ddbad6dd48ef793a5a065b1739dbedfbc.png)

Demo is selected and labeled simulated. This frame is not evidence that an external model is reachable.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Demo: simulated, no API key required
Cloud: disabled by default
Catalog: configuration metadata, never provider keys
```

Expected catalog and provider-selection behavior. A catalog entry is not a successful connectivity check.

### What should work now

- [ ] Find deterministic Demo and optional Ollama selection

- [ ] Verify catalog output contains no keys

- [ ] Keep cloud inference disabled for this exercise

## Common mistakes

- [ ] A local-only document must never silently fall back to a cloud model.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Keep provider choice explicit

- [ ] Find deterministic Demo and optional Ollama selection

- [ ] Verify catalog output contains no keys

- [ ] Keep cloud inference disabled for this exercise

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 15.1 - Provider-neutral stream

What to do: Keep a small async provider protocol and deterministic demo implementation for key-free tests.

![Expected result](images/28efbc804696d346e1c0d5a376b775fa36866ac48afc94d4a51cdf25fa8bcf9f.png)

Expected result: Provider-neutral stream

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 15.2 - Completion is explicit

What to do: Adapters normalize stream output and require their provider completion markers.

![Expected result](images/e540168795defe1a7eede21404f31c79d05307609d21751f71284ce3152fa1b9.png)

Expected result: Completion is explicit

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 15.3 - No API keys in client

What to do: Expose a secret-free catalog and explicit model allowlists. Report configuration separately from verified connection health.

![Expected result](images/4d800955f2af276a4a62183bfec1110a2b25e23b9b9d53fbab44972daa45a45c.png)

Expected result: No API keys in client

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 15.4 - No silent cloud fallback

What to do: Keep local/cloud selection explicit; never silently send local-only context to cloud fallback.

![Expected result](images/4fae8947d65f83aec5f42de56102c1a5cbf6e9df0aad803dcbbff0d98eaab3ab.png)

Expected result: No silent cloud fallback

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 15.5 - Only supported actions

What to do: Add capability metadata and separate embeddings/STT/TTS interfaces when those modules arrive.

![Expected result](images/9c48eb36fc81ce5baf0f10a47da0f10825ec55a6082adaec17e3e8b1cf908f31.png)

Expected result: Only supported actions

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does a configured catalog entry prove connectivity?

- [ ] A. No, configuration and live connectivity differ

- [ ] B. Yes, if a label is displayed

- [ ] C. Yes, for every HTTPS URL

Hint: A local-only document must never silently fall back to a cloud model.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/15

## Answer - read after trying

Correct answer: A

Only an intentional real request can establish that a provider/model is reachable and usable.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

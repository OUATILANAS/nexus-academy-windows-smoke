Lesson 14 of 40 | CORE PATH

# Streaming assistant API and cancellation

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Send a demo request, interrupt it, then compare its persistence with a completed response.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the chat function in main.py. Find the conversation and model permission checks.

### Action 2

Follow the incoming text stream to the Flutter client.

### Action 3

Interrupt a response. Incomplete text must be marked unsaved; only finished responses are saved.

## The matching code ZIP

Open Lesson_14_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/api/main.py

project_reference/apps/flutter_app/lib/core/api.dart

project_reference/apps/flutter_app/lib/features/assistant/assistant_page.dart

project_reference/apps/flutter_app/test/stream_test.dart

## A small code example

### Code - main.py - existing complete chat function excerpt

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
@app.post("/api/v1/workspaces/{wid}/conversations/{cid}/stream")
def chat(
    wid: str,
    cid: str,
    data: ChatInput,
    request: Request,
    user=Depends(current_user),
    r=Depends(repo),
):
    conversation = r.record(Conversation, wid, cid)
    if user.demo and data.provider not in {"demo", "ollama"}:
        raise HTTPException(403, "Cloud inference is unavailable in demo accounts")
    try:
        provider = ProviderRegistry(settings).resolve(data.provider, data.model)
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from None
    limiter.check((user.id, "chat"), limit=12)
    if data.provider == "demo" and not settings.demo_enabled:
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/2baeec325673da5d7208422525cb847ddbad6dd48ef793a5a065b1739dbedfbc.png)

Actual app with a completed, persisted deterministic Demo response. Demo is explicitly simulated; no external AI account is connected.

### What should work now

- [ ] Confirm a complete response survives reload

- [ ] Cancel a second request and inspect its unsaved partial label

- [ ] Read the UTF-8 boundary regression test

## Common mistakes

- [ ] A disconnected stream must not be treated as a completed answer.

- [ ] Do not label deterministic Demo output as live model reasoning.

## Challenge to finish this lesson

### Cancel an assistant stream honestly

- [ ] Confirm a complete response survives reload

- [ ] Cancel a second request and inspect its unsaved partial label

- [ ] Read the UTF-8 boundary regression test

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 14.1 - User message stored safely

What to do: Authorize workspace/conversation and validate the model before storing the user message.

![Expected result](images/ee013a11d52b1a344f13e96b4b9572af9bd7602b42ec0d1f1723af733efe3e70.png)

Expected result: User message stored safely

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 14.2 - Typed deltas arrive

What to do: Load bounded history, dispatch to the selected provider and stream SSE JSON deltas.

![Expected result](images/8510dbdd5fb41de5956389e5e53c6e5ccc5b959495575dc29ca8b4fc56334c80.png)

Expected result: Typed deltas arrive

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 14.3 - Interrupted reply not saved

What to do: Detect disconnect/cancellation and require a protocol-complete provider response before saving assistant output.

![Expected result](images/8569dcc880ebe87f3d5e1e30610b914bf36686b99f811ebcca7d8f846e8dfd1f.png)

Expected result: Interrupted reply not saved

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 14.4 - Assistant output persisted

What to do: Use a new short transaction for completed assistant persistence; do not hold a DB connection across inference.

![Expected result](images/3ca8251b367252a877c4d74c5a6e145bbc4db26c3da82c5b5d5662cb88a18a73.png)

Expected result: Assistant output persisted

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 14.5 - Unsaved interruption labeled

What to do: Parse UTF-8/SSE incrementally on the client; label interrupted output unsaved.

![Expected result](images/c6504549130c3e906eaf6a34d8561fe99a845824a0709a8bd6837f352f406726.png)

Expected result: Unsaved interruption labeled

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does end-of-file alone prove successful model completion?

- [ ] A. Only when the last character is punctuation

- [ ] B. No, require the provider protocol completion condition

- [ ] C. Yes, every disconnect means completion

Hint: Compare the delta, done and error SSE events.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/14

## Answer - read after trying

Correct answer: B

Interrupted streams must not be saved as completed assistant responses.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

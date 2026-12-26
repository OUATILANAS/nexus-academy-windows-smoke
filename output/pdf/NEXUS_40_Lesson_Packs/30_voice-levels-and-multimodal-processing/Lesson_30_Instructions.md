Lesson 30 of 40 | OPTIONAL EXTENSION LAB

# Voice levels and multimodal processing

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run RMS and AudioLevel tests using supplied samples; verify off remains off regardless of amplitude input.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the voice lesson. Ask for microphone access only after the user presses its control.

### Action 2

Animate real captured audio levels. Send authorized audio for transcription, then use normal assistant permission checks.

### Action 3

Offer text controls. Stop recording or playback on interruption or when the platform requires it.

## The matching code ZIP

Open Lesson_30_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/experience.py

code_examples/flutter/lib/event_views.dart

## A small code example

### Code - RMS helper - complete pure function

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
def rms(samples: list[float]) -> float:
    if not samples:
        return 0.0
    if not all(isfinite(x) and -1 <= x <= 1 for x in samples):
        raise ValueError("Expected normalized finite audio")
    return sqrt(sum(x * x for x in samples) / len(samples))
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/273fa489201764fb28a75b73696e5c405d4d9bd49a3a284a0bd2d674e3361dba.png)

Actual lesson capture with recording=false. It does not record or transcribe audio.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
rms([1.0, -1.0]) == 1.0
rms([]) == 0.0
```

Expected pure RMS results. The display must stay Microphone off when recording=false, regardless of supplied amplitude.

### What should work now

- [ ] Reject invalid/non-finite sample values

- [ ] Confirm Microphone off ignores supplied amplitude

- [ ] Describe when a real permission prompt should appear

## Common mistakes

- [ ] Do not animate Listening from random samples in the real app.

- [ ] Ask for microphone permission only at a direct user recording action.

## Challenge to finish this lesson

### Make microphone-off state truthful

- [ ] Reject invalid/non-finite sample values

- [ ] Confirm Microphone off ignores supplied amplitude

- [ ] Describe when a real permission prompt should appear

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 30.1 - Capture is intentional

What to do: Request microphone/camera/files only after a direct user action and show a clear active indicator.

![Expected result](images/ab5e8a17373566292c1032c85ef7df22820e2aafcdc671a668b714b429d28d68.png)

Expected result: Capture is intentional

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 30.2 - Level follows real signal

What to do: Capture normalized samples through a reviewed platform adapter and compute a bounded RMS/FFT visualization.

![Expected result](images/4d2a5cd43e9c0a860ea305379beb206e809e047413090fb202b087769a3aefd1.png)

Expected result: Level follows real signal

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 30.3 - Bounded transcription input

What to do: Stream to an authorized STT session with size limits/backpressure/cancellation.

![Expected result](images/88ce934579e384c2e7a32fa9b62170550f1b453d99b815a87e1e5a029253e868.png)

Expected result: Bounded transcription input

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 30.4 - Speaking reflects actual audio

What to do: Use final transcript through the normal conversation/tool policy and derive speaking motion from actual TTS playback.

![Expected result](images/82e5829ebdd8aface57b738aded377381a7db1961bf9b24b39a6ce6a7f814555.png)

Expected result: Speaking reflects actual audio

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 30.5 - No hidden recording

What to do: Provide text alternatives and stop capture/playback on interruption/background as the platform requires.

![Expected result](images/8d3d7baa0b903f26ca6e53284c1fbfd7a0694c41581f0927cd2876ddb838bccc.png)

Expected result: No hidden recording

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

When should listening visuals be operational?

- [ ] A. When real microphone capture is active

- [ ] B. Whenever the sphere is cyan

- [ ] C. Whenever random amplitudes are available

Hint: This lesson does not record, transcribe or synthesize audio.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/30

## Answer - read after trying

Correct answer: A

A recording indicator must reflect actual capture, with a visible stop action and consent.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

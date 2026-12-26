Lesson 20 of 40 | OPTIONAL EXTENSION LAB

# Secure upload and text chunking

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Use a small UTF-8 text fixture and verify that every chunk maps back to exact source offsets.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the upload and chunking lesson. Check permissions, file size and actual file type before parsing.

### Action 2

Parse in a restricted worker. Keep page numbers and text positions when splitting text into chunks.

### Action 3

Show processing and Retry states. Deletion must remove both the original file and its generated data.

## The matching code ZIP

Open Lesson_20_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/documents.py

code_examples/python/test_lessons.py

## A small code example

### Code - documents.py - complete UTF-8 TXT-only lesson

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"Tutorial TXT ingestion only; other formats require sandboxed real parsers."

import hashlib
import re
from dataclasses import dataclass


@dataclass(frozen=True)
class Chunk:
    id: str
    workspace: str
    version: str
    start: int
    end: int
    text: str


def ingest_txt(
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
UTF-8 TXT  >  chunks with immutable version and offsets
source[chunk.start:chunk.end] == chunk.text
Binary / invalid UTF-8 / invalid overlap  >  rejected
```

Expected chunking invariants. The supplied parser does not implement PDF, DOCX, XLSX or OCR.

### What should work now

- [ ] Reject a binary or invalid UTF-8 upload

- [ ] Check chunk overlap is smaller than chunk size

- [ ] Round-trip each chunk text against its source range

## Common mistakes

- [ ] Preserve immutable document version IDs in chunk identity.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Chunk a real TXT file safely

- [ ] Reject a binary or invalid UTF-8 upload

- [ ] Check chunk overlap is smaller than chunk size

- [ ] Round-trip each chunk text against its source range

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 20.1 - Oversize / foreign denied

What to do: Authorize upload and enforce byte/file/workspace limits before parser work.

![Expected result](images/029b08c2749bd34a2ac032f7c6cf6982b3cb22b909c1cb33e7cdeaf9b4a836b6.png)

Expected result: Oversize / foreign denied

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 20.2 - Server-generated object key

What to do: Sniff/validate type and stream into quarantine storage with server-generated keys.

![Expected result](images/c00886903b99af2a46c2d166a8f4afd0181eeb21d9bf8e6a2b72a214e7e79c23.png)

Expected result: Server-generated object key

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 20.3 - Unsafe parsing isolated

What to do: Run format-specific parsers/OCR in low-privilege resource-limited workers with restricted egress.

![Expected result](images/61bd20e945d6d14d3cf60f0c132db806007a3051b07933a6ec8d895702a1a8b1.png)

Expected result: Unsafe parsing isolated

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 20.4 - Traceable deterministic chunks

What to do: Keep normalized text offsets/page provenance and create deterministic chunk IDs per immutable version.

![Expected result](images/c290134dd5d5c74941de3d49201dbe2a9252da8d3c5b64e3db683a268e72dbc0.png)

Expected result: Traceable deterministic chunks

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 20.5 - Derived storage also cleared

What to do: Mark processing stages explicitly and offer retry; deletion must clear original/derived storage.

![Expected result](images/db160be2574fbb9866b7bcd07e24d96a4c2450fc09cdc6b5cdc3d9e9a69c790c.png)

Expected result: Derived storage also cleared

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does the TXT example parse PDF, DOCX and OCR?

- [ ] A. Yes, if the content looks readable

- [ ] B. No, those require real isolated format-specific parsers

- [ ] C. Yes, by renaming extensions

Hint: Preserve immutable document version IDs in chunk identity.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/20

## Answer - read after trying

Correct answer: B

The lesson is intentionally TXT-only; other formats require real parsers, quarantine and resource limits.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

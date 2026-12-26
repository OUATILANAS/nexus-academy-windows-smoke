Lesson 21 of 40 | OPTIONAL EXTENSION LAB

# Semantic retrieval, citation validation and pgvector

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run retrieval tests and reject an answer that cites a chunk outside the permitted evidence set.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the retrieval lesson. Use the supplied test embeddings so no paid key is needed.

### Action 2

Search only documents the user may access. Check each citation points to a retrieved source.

### Action 3

Test a question the documents cannot answer. A source ID alone does not prove an answer is correct.

## The matching code ZIP

Open Lesson_21_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/rag.py

code_examples/python/documents.py

code_examples/rag_schema.sql

## A small code example

### Code - rag.py - complete scoped retrieval/citation lesson

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"Tutorial scoped retrieval/citations with injected embeddings; no paid calls."

from collections.abc import Callable
from dataclasses import dataclass
from math import isfinite, sqrt

from documents import Chunk


def cosine(a: list[float], b: list[float]) -> float:
    if not a or len(a) != len(b) or not all(isfinite(x) for x in a + b):
        raise ValueError("Embedding dimensions/values invalid")
    denominator = sqrt(sum(x * x for x in a) * sum(x * x for x in b))
    if denominator == 0:
        return 0.0
    return sum(x * y for x, y in zip(a, b)) / denominator
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Retrieve: only authorized workspace chunks
Embedding shape mismatch: rejected
Unknown citation ID: rejected
Insufficient supporting evidence: do not invent an answer
```

Expected retrieval/citation checks. This is not a complete document-chat service or a claim that production vectors are indexed.

### What should work now

- [ ] Validate finite matching embedding dimensions

- [ ] Exclude foreign workspace chunks before ranking

- [ ] Reject an unknown source ID

## Common mistakes

- [ ] The supplied vector(3) SQL is a teaching schema, not your production embedding dimension.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Retrieve evidence and reject fake citations

- [ ] Validate finite matching embedding dimensions

- [ ] Exclude foreign workspace chunks before ranking

- [ ] Reject an unknown source ID

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 21.1 - Embedding dimensions match

What to do: Persist only ready document-version chunks with provenance and embedding-model/dimension metadata.

![Expected result](images/da617b2636df6f46162f168d8109c4125801b02b69ff67f9e412e59efed1d84e.png)

Expected result: Embedding dimensions match

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 21.2 - No provider key needed

What to do: Inject the embedding function so deterministic tests run without a provider key.

![Expected result](images/a57143947c145189eac1ccf7bd3ad9049c22210425ef7dc3f10d48be2171b906.png)

Expected result: No provider key needed

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 21.3 - Foreign sources excluded

What to do: Filter authorization scope before ranking and again when returning selected sources.

![Expected result](images/37f764fee5826704e6a67a1f068c2689e50f913068cd496bab83adfb429c8ee9.png)

Expected result: Foreign sources excluded

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 21.4 - Invented citation rejected

What to do: Retrieve/rerank a bounded evidence set and validate returned source IDs against that exact set.

![Expected result](images/33ae106aaa514ef65ea4958e46b5c47b526649373c8fec57d532921830eec2e3.png)

Expected result: Invented citation rejected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 21.5 - ID alone is insufficient

What to do: Evaluate evidence support and unanswerable cases; citation existence alone does not prove a claim.

![Expected result](images/32cffc176cceacb882a324c60fd3604f010a79599092474bc3b655af4adba307.png)

Expected result: ID alone is insufficient

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does a valid cited ID alone prove factual support?

- [ ] A. No, evaluate whether the cited evidence supports the claim

- [ ] B. Yes, every ID is authoritative

- [ ] C. Only if the badge is green

Hint: The supplied vector(3) SQL is a teaching schema, not your production embedding dimension.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/21

## Answer - read after trying

Correct answer: A

Citation validation establishes traceability. Grounding and faithfulness require separate evaluation.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

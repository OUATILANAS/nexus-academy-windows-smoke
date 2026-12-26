Lesson 26 of 40 | OPTIONAL EXTENSION LAB

# Validated workflow DAG execution

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run a small DAG, then introduce a cycle and missing dependency and verify both fail validation.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the workflow engine lesson. Give nodes stable IDs and typed inputs and outputs.

### Action 2

Reject missing dependencies, duplicate IDs and cycles. Run a node only after its dependencies finish.

### Action 3

Save real outputs and statuses. Add approvals, cancellation, retry limits and budgets before production use.

## The matching code ZIP

Open Lesson_26_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/workflows.py

code_examples/python/test_lessons.py

## A small code example

### Code - workflows.py - complete synchronous teaching interpreter

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"Tutorial synchronous DAG interpreter; not a scheduler or durable worker."

from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class Node:
    id: str
    kind: str
    dependencies: tuple[str, ...] = ()


def order(nodes: list[Node]) -> list[Node]:
    by_id = {n.id: n for n in nodes}
    if len(by_id) != len(nodes) or len(nodes) > 100:
        raise ValueError("Duplicate nodes or graph too large")
    if any(d not in by_id for n in nodes for d in n.dependencies):
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
outputs['b'] == 4
events[-1]['state'] == 'succeeded'
```

Expected values in the provided two-node DAG test. Cycles, missing dependencies and unknown handlers must fail validation.

### What should work now

- [ ] Verify a real downstream handler output

- [ ] Reject missing or unknown nodes

- [ ] Explain idempotency after redelivery

## Common mistakes

- [ ] A synchronous DAG lesson is not a queue, scheduler or crash recovery system.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Validate before running a workflow

- [ ] Verify a real downstream handler output

- [ ] Reject missing or unknown nodes

- [ ] Explain idempotency after redelivery

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 26.1 - Stable graph contract

What to do: Define nodes with stable IDs, typed configurations and input/output ports.

![Expected result](images/63332194c785715dca1d3f26f649394242147c635cbc256549ca0eb8beec7d6b.png)

Expected result: Stable graph contract

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 26.2 - Reject before dispatch

What to do: Validate duplicates, missing dependencies, cycles and unknown handler kinds before dispatch.

![Expected result](images/622480f5a1b1f15fab42f96f21de343c673d8388b6346c2043f9373aa19701b5.png)

Expected result: Reject before dispatch

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 26.3 - Real node events recorded

What to do: Topologically execute ready nodes and record real running/succeeded/failed events.

![Expected result](images/df71ccb075a89f0926d7b5838150c92a4258a3d2bbab5b0056a619987f90d4eb.png)

Expected result: Real node events recorded

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 26.4 - Approved side effect only

What to do: Persist outputs/idempotency and use approvals for consequential nodes.

![Expected result](images/9665097b9efb1decb36b817f64884962a418cb5c3b8eeef89fa56b37a27cee44.png)

Expected result: Approved side effect only

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 26.5 - Cancel and resume bounded

What to do: Add durable waits for delays/approval, bounded loops, retries, cancellation and per-run budgets.

![Expected result](images/612e3861ef8e841367c01e8398a1cef81118be6d9560935c915d5776060f292b.png)

Expected result: Cancel and resume bounded

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Where should a scheduled workflow run?

- [ ] A. Only while its canvas is visible

- [ ] B. In backend services independent of an open browser

- [ ] C. Only in a mobile animation callback

Hint: A synchronous DAG lesson is not a queue, scheduler or crash recovery system.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/26

## Answer - read after trying

Correct answer: B

Durable scheduling cannot rely on a student keeping an app or device awake.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

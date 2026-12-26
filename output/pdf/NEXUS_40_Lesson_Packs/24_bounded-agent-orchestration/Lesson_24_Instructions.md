Lesson 24 of 40 | OPTIONAL EXTENSION LAB

# Bounded agent orchestration

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run a deterministic read-only agent with a small step limit and try an unknown tool.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the agent lesson. Set allowed tools, data access, maximum steps, time and budget.

### Action 2

Run only the supplied read-only tools in the tutorial. Save each real run status.

### Action 3

Test cancellation and limits. Child agents share the parent's budget and cannot delegate forever.

## The matching code ZIP

Open Lesson_24_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/agents.py

code_examples/python/test_lessons.py

## A small code example

### Code - agents.py - complete bounded teaching loop

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"""Tutorial bounded read-only agent; deterministic demo model in tests."""

import time
from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class AgentLimits:
    max_steps: int = 4
    timeout_seconds: float = 5


def run_agent(
    prompt: str,
    model: Callable,
    tools: dict[str, Callable],
    allowed: set[str],
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Allowed read-only tool  >  tool_result  >  succeeded
Unknown tool  >  PermissionError
Repeated actions beyond limit  >  step budget exhausted
Cancellation before dispatch  >  cancelled
```

Expected bounded-loop behavior in the deterministic agent example, not evidence of a durable agent service.

### What should work now

- [ ] Verify allowed tool success

- [ ] Reject a denied tool

- [ ] Verify step exhaustion and cancellation

## Common mistakes

- [ ] Do not promote an in-memory event list as a durable orchestration engine.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Stop an uncontrolled agent loop

- [ ] Verify allowed tool success

- [ ] Reject a denied tool

- [ ] Verify step exhaustion and cancellation

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 24.1 - Bounded execution contract

What to do: Configure identity/model/tools/knowledge/memory scope, max steps, deadline and token/cost limits.

![Expected result](images/2dbc5853fadeb1f9170a02542c3e35c45bbc404aa09c097b61a836a6f694b9d6.png)

Expected result: Bounded execution contract

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 24.2 - Typed action requested

What to do: Reserve budget, load authorized context and request a typed action.

![Expected result](images/858976f79fb20558c29610a2dde5e1de91f69c36fc11e53bb67860dbad1ffca5.png)

Expected result: Typed action requested

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 24.3 - Writes require approval layer

What to do: Dispatch only allowed read-only tutorial tools; production writes must use the approval layer.

![Expected result](images/0d18948117e5ef33abfc817c7c7fbec28a5ef452d80ecb14fc36fda9d8829aa0.png)

Expected result: Writes require approval layer

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 24.4 - Persisted transition history

What to do: Check cancellation/deadline between steps and persist every transition/result for recovery.

![Expected result](images/0a6009f6c3b04cffbbab54d3518a6ab6780948304f3f5c8ef354a3ce0f00821f.png)

Expected result: Persisted transition history

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 24.5 - No delegation cycles

What to do: Allocate child-agent budgets from the parent and cap delegation depth/cycles.

![Expected result](images/7a3bacf3a70b2f15c40dfeeefdcb6841d173a490acaf1531a9571c4927f0d8f5.png)

Expected result: No delegation cycles

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Can this synchronous teaching loop preempt a blocking tool?

- [ ] A. No, production needs real timeout or process boundaries

- [ ] B. Yes, after any string output

- [ ] C. Yes, because it checks time between steps

Hint: Do not promote an in-memory event list as a durable orchestration engine.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/24

## Answer - read after trying

Correct answer: A

Cooperative checks between steps cannot interrupt a blocking call already in progress.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

Lesson 23 of 40 | OPTIONAL EXTENSION LAB

# Secure tools and payload-bound approvals

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run the approval gate tests, then change a proposed payload and verify the previous approval cannot authorize it.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the tool and approval lesson. Give every tool validated inputs and permission checks.

### Action 2

For an important change, show exactly what will happen before asking for approval.

### Action 3

Approve only that exact proposal, use it once, and recheck access, budget and cancellation before running it.

## The matching code ZIP

Open Lesson_23_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/approvals.py

project_reference/services/ai_engine/policy.py

## A small code example

### Code - policy.py - complete existing deny-by-default primitive

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
from dataclasses import dataclass


@dataclass(frozen=True)
class ToolRequest:
    workspace_id: str
    tool: str
    consequential: bool = False


class ToolPolicy:
    "Policy primitive only. No tool runner is enabled in the foundation milestone."

    @staticmethod
    def authorize(
        request: ToolRequest,
        workspace_id: str,
        allowed: frozenset[str],
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Exact approved payload + scope + tool + expiry  >  allowed once
Changed payload / foreign workspace / expired / reused  >  denied
```

Expected approval gate outcomes. The teaching dataclass must become an atomic durable record before production tool execution.

### What should work now

- [ ] Reject a foreign workspace or tool

- [ ] Reject expired or already used approval

- [ ] Reject payload changes after approval

## Common mistakes

- [ ] The lesson gate is in-process; production needs durable atomic single-use decisions.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Bind approval to the exact action

- [ ] Reject a foreign workspace or tool

- [ ] Reject expired or already used approval

- [ ] Reject payload changes after approval

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 23.1 - Typed call boundary

What to do: Register tools by stable name/version and validate closed typed input/output schemas.

![Expected result](images/a3e5ab8f662132ea34f1e421e1018da6801809f56f30d9410363b62653a39326.png)

Expected result: Typed call boundary

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 23.2 - Model cannot grant access

What to do: Check current workspace/user/agent permissions independently of the model.

![Expected result](images/a0b07a35b2721935346a1ca49ff7774c8385f05b35fdf1d31068d27af6497263.png)

Expected result: Model cannot grant access

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 23.3 - Exact payload is inspectable

What to do: For consequential writes create a readable proposal and hash its canonical payload.

![Expected result](images/e741088b5219dc59d1c98b95cd82db1858fcf29c6b7d2ff2de00a56776b3ff2c.png)

Expected result: Exact payload is inspectable

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 23.4 - Consume exact approval once

What to do: Approve only the exact payload, target version, scope and expiry; consume once immediately before dispatch.

![Expected result](images/08fc4dc863e5d18bf261d8af377427ffe2b11996f867206b5b00ea46df7bec87.png)

Expected result: Consume exact approval once

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 23.5 - Idempotent untrusted result

What to do: Recheck permissions/budget/cancellation and execute idempotently. Treat the returned result as untrusted data.

![Expected result](images/1aa541e65d1d21785a59dca2016b01914af2ac6230f26b6e8fd325c5f45c2c85.png)

Expected result: Idempotent untrusted result

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Can a model prompt override server tool permission?

- [ ] A. Yes, after enough retries

- [ ] B. No, authorization remains independent

- [ ] C. Yes, if it says urgent

Hint: The lesson gate is in-process; production needs durable atomic single-use decisions.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/23

## Answer - read after trying

Correct answer: B

Instructions in models/documents/tool results cannot grant server capabilities.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

Lesson 35 of 40 | CORE PATH

# Tests for backend lesson algorithms

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Execute the supplied 34 lesson tests and keep the exact output in your course notes.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the code reference below and run the Python lesson test commands.

### Action 2

Read failures before changing code. Test both expected successes and rejected requests.

### Action 3

Keep paid network calls mocked. Record actual results; lesson tests are not a complete security audit.

### macOS / Linux - project_reference folder

```
.venv/bin/python -m unittest discover -s ../code_examples/python -v
```

### Windows - project_reference folder

```
.venv\Scripts\python.exe -m unittest discover -s ../code_examples/python -v
```

## The matching code ZIP

Open Lesson_35_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/test_lessons.py

code_examples/python/test_oauth_token.py

## A small code example

### Code - test_oauth_token.py - full mocked transport tests

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
import unittest

import httpx
from oauth_token import exchange


class TokenTests(unittest.IsolatedAsyncioTestCase):
    async def test_mock_exchange(self):
        def handler(request):
            self.assertIn(b"code_verifier=verifier", request.content)
            return httpx.Response(200, json={"access_token": "TEST_ONLY"})

        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
            result = await exchange(
                client,
                endpoint="https://provider.test/token",
                approved_host="provider.test",
                code="TEST_CODE",
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Ran 34 tests
OK
```

Expected Python lesson suite summary for the supplied source. Timing and formatting may differ; mocked HTTP does not verify live external connectivity.

### What should work now

- [ ] Run both domain and mocked OAuth tests

- [ ] Identify at least one negative authorization case

- [ ] Separate test success from production security claims

## Common mistakes

- [ ] Use the supplied locked environment so httpx is available.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Run the Python evidence suite

- [ ] Run both domain and mocked OAuth tests

- [ ] Identify at least one negative authorization case

- [ ] Separate test success from production security claims

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 35.1 - 34 tests pass

What to do: Run the stdlib domain tests with Python 3.12; run all tests through the existing .venv for httpx.

![Expected result](images/89be54024d948970b2c1796d5debd84b77dfc6885609acaefa24391e059d8351.png)

Expected result: 34 tests pass

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 35.2 - Failures are asserted

What to do: Check both positive behavior and permission/conflict/budget failures.

![Expected result](images/6b4fc2402aaf397299cfb00b93d42ac62411014eb5977d1584ab0d2f93c000fb.png)

Expected result: Failures are asserted

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 35.3 - No paid network call

What to do: Keep cloud/network calls mocked and label fixtures explicitly.

![Expected result](images/d90ff4008195ceddb141b6ccde0a15761938b901fe86c0f6310f63480092617a.png)

Expected result: No paid network call

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 35.4 - Persistence path is checked

What to do: Add repository/API integration tests when promoting a lesson into the real app.

![Expected result](images/a5bfd19845995e0edde28f4335556b78eb510c6adbd1f656f177d12061112725.png)

Expected result: Persistence path is checked

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 35.5 - No inflated audit claim

What to do: Record exact commands/results and unresolved failures rather than claiming a complete security audit.

![Expected result](images/1e723c7cf9bc88fb0c253f3702094a9090d40968b7d7a4725cee1cb39cf4f674.png)

Expected result: No inflated audit claim

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Do mocked HTTP tests verify live provider connectivity?

- [ ] A. Only when they return HTTP 200

- [ ] B. No, they verify the expected protocol behavior

- [ ] C. Yes, including billing

Hint: Use the supplied locked environment so httpx is available.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/35

## Answer - read after trying

Correct answer: B

MockTransport avoids real accounts/cost and checks implementation behavior only.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

Lesson 28 of 40 | OPTIONAL EXTENSION LAB

# OAuth connection state and real token exchange

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run the mocked OAuth tests and inspect PKCE/state binding without authorizing an external service.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the OAuth lesson. Explain requested permissions before asking the user to connect an account.

### Action 2

Create and check one-time state and PKCE values on the server before exchanging the returned code.

### Action 3

Encrypt tokens. Show Connected only after a real API request succeeds, and handle revoked or expired access.

## The matching code ZIP

Open Lesson_28_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/python/integrations.py

code_examples/python/oauth_token.py

code_examples/python/test_oauth_token.py

## A small code example

### Code - integrations.py - complete PKCE/state tutorial

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
"""Tutorial OAuth PKCE/state validation; does not authorize a connection."""

import base64
import hashlib
import hmac
import secrets
from dataclasses import dataclass
from urllib.parse import urlencode, urlparse


@dataclass
class PendingOAuth:
    state: str
    verifier: str
    expires_at: float
    used: bool = False
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Correct unused state + code + unexpired request  >  accepted once
Wrong state / reused / expired request  >  rejected
Token endpoint outside configured host  >  denied
```

Expected mocked OAuth test behavior. No real external account is connected by this lesson.

### What should work now

- [ ] Reject wrong state and reused callbacks

- [ ] Reject a non-allowlisted token host

- [ ] Verify code_verifier is included in the mocked exchange

## Common mistakes

- [ ] A mocked exchange or saved form is not a Connected account.

- [ ] Reject wrong/expired/reused state and unapproved destinations.

## Challenge to finish this lesson

### Validate OAuth without connecting an account

- [ ] Reject wrong state and reused callbacks

- [ ] Reject a non-allowlisted token host

- [ ] Verify code_verifier is included in the mocked exchange

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 28.1 - Intentional external authorization

What to do: Explain scopes/capabilities and obtain external authorization intentionally.

![Expected result](images/8ec3405773fdd05be6b217a8551bdbd54fa1c10ab4f162c8946f32dd3ef89cd0.png)

Expected result: Intentional external authorization

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 28.2 - Bound to current user

What to do: Create random state and a PKCE verifier/challenge; bind pending state to the user/session and expiry server-side.

![Expected result](images/c617b7ff896e3dc409e26da2c14706afd52d293369bc7d8918f5e3ef14b3f3de.png)

Expected result: Bound to current user

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 28.3 - Invalid callback rejected

What to do: Validate callback once, then exchange the code at the fixed reviewed HTTPS token endpoint.

![Expected result](images/96f114432c21ac05a1b9b7f3bc26fd918efa52100e0b08616062b8f14a6237f2.png)

Expected result: Invalid callback rejected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 28.4 - Connected only after success

What to do: Encrypt credentials server-side, serialize refresh rotation and verify a real API call before Connected.

![Expected result](images/ed13a0d9b0ced376d0a92e3f655ec1c44b72b0f18ac84c4cfcac4ce296058723.png)

Expected result: Connected only after success

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 28.5 - Audited truthful sync state

What to do: Handle revocation, scope loss, webhook replay and sync cursors with audits.

![Expected result](images/9e70680d0d7d2bf87a690a8f6fa5342b258015625b79fd6b45d6160e48ac0e48.png)

Expected result: Audited truthful sync state

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

When may an integration show Connected?

- [ ] A. When its logo appears

- [ ] B. As soon as a credential field is filled

- [ ] C. After real supported authentication and a permitted API check

Hint: External authorization is optional and must be intentional; this challenge needs no account.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/28

## Answer - read after trying

Correct answer: C

A form or mock transport is not an authenticated external connection.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

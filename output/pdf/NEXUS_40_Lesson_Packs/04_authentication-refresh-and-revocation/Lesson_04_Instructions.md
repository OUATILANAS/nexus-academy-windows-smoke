Lesson 04 of 40 | CORE PATH

# Authentication, refresh and revocation

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Explain register/login, access expiry, refresh rotation and replay revocation using the supplied security module.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open security.py. Find how passwords are checked and stored as hashes, rather than readable text.

### Action 2

Follow login, refresh and logout in the code. Refresh must replace the old secret, and logout must block later requests.

### Action 3

Check the cookie and session rules in the full guide. Never print passwords or tokens in logs.

## The matching code ZIP

Open Lesson_04_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/api/security.py

project_reference/services/api/config.py

project_reference/services/api/schemas.py

project_reference/services/api/tests/test_api.py

## A small code example

### Code - security.py - session creation and caller resolution excerpts

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
def create_session(db: DB, user: User, response: Response, family=None):
    raw = secrets.token_urlsafe(48)
    session = Session(
        user_id=user.id, refresh_hash=digest(raw), expires=time.time() + 86400 * 30
    )
    if family:
        session.family = family
    db.add(session)
    db.flush()
    token = jwt.encode(
        {
            "sub": user.id,
            "sid": session.id,
            "exp": int(time.time()) + 900,
            "iat": int(time.time()),
            "iss": "nexus-ai",
            "aud": "nexus-client",
        },
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/fb1ecd6abf30a82f8c55f3c498bae89d9edd64aea11e8da7af6dab7988e25848.png)

Blank fields and deliberate demo entry; never publish credentials as a checkpoint screenshot.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Authenticated request: 200
Expired or revoked session: 401
Replayed refresh token: rejected; token family revoked
```

Expected authentication outcomes. Token values must not appear in screenshots or logs.

### What should work now

- [ ] Find the Argon2 password verification

- [ ] Identify the hashed refresh value and 15-minute JWT

- [ ] Run the supplied authentication regression tests

## Common mistakes

- [ ] An account selected in the UI does not replace server session validation.

- [ ] Do not put refresh secrets in URLs, notes or browser screenshots.

## Challenge to finish this lesson

### Follow a refresh token rotation

- [ ] Find the Argon2 password verification

- [ ] Identify the hashed refresh value and 15-minute JWT

- [ ] Run the supplied authentication regression tests

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 04.1 - No plaintext passwords

What to do: Use Argon2id hashes and validate passwords on register/login. Never store plaintext passwords.

![Expected result](images/7e14c425148f209d6c23349933512c9bd57f1ef86fc3ca78aa9a044e2a03c3c8.png)

Expected result: No plaintext passwords

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 04.2 - Revocable session stored

What to do: Create a revocable session and short-lived access JWT; store only a hash of the opaque refresh secret.

![Expected result](images/8008e10c640148f8ceb0fe86dcd34ed2a1db66a12eb555058b0deeabf586b27d.png)

Expected result: Revocable session stored

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 04.3 - Replay revokes family

What to do: On refresh atomically consume/rotate and revoke the family on replay. Serialize refresh attempts on the client.

![Expected result](images/d6b34d3ecd7e27a201c7133c3a9915545ef8b41b3068328c6aa021c2983ad450.png)

Expected result: Replay revokes family

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 04.4 - Credentials protected

What to do: Use HttpOnly refresh cookies on web, Secure in HTTPS production and approved Origins; native credentials use secure storage.

![Expected result](images/5ed9169c97d1d8b254146ac4d89ae39c3248ed6dfd555280826a7c00a43a9603.png)

Expected result: Credentials protected

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 04.5 - Expired access denied

What to do: Check revoked sessions during authenticated requests and never log credentials.

![Expected result](images/993be9d97e26f4bb1de5c695ee1e1b46683e32ebc8214e99dd98d52f00154e3f.png)

Expected result: Expired access denied

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Where should browser refresh credentials be stored?

- [ ] A. A URL query parameter

- [ ] B. SharedPreferences exposed to web scripts

- [ ] C. An HttpOnly cookie, Secure under production HTTPS

Hint: Read create_session, current_user and rotate together.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/4

## Answer - read after trying

Correct answer: C

The web flow protects refresh credentials with cookie flags and Origin checks; native storage has a separate secure path.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

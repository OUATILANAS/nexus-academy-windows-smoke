Lesson 37 of 40 | CORE PATH

# Docker, CI and production configuration

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Inspect development Compose/CI and build the intended web artifact with the correct API URL.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the Docker and deployment files. Use strong secrets and never put them in frontend code.

### Action 2

Start the database and run migrations. Redis and MinIO still need application wiring in this baseline.

### Action 3

Run release checks. Add HTTPS, shared quotas, spending limits, monitoring and tested backups before production use.

## The matching code ZIP

Open Lesson_37_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/docker-compose.yml

project_reference/.github/workflows/ci.yml

project_reference/infrastructure/docker/api.Dockerfile

project_reference/docs/DEPLOYMENT.md

## A small code example

### Code - docker-compose.yml - existing complete development stack

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: yaml.

```
services:
  postgres:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_DB: nexus
      POSTGRES_USER: nexus
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD in .env}
    volumes:
    - postgres_data:/var/lib/postgresql/data
    - ./infrastructure/database/init.sql:/docker-entrypoint-initdb.d/001-vector.sql:ro
    healthcheck:
      test:
      - CMD-SHELL
      - pg_isready -U nexus
      interval: 5s
      timeout: 3s
      retries: 20
  redis:
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

The actual web foundation you should be able to open. This photo does not certify a production deployment.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
build/web/index.html
build/web/main.dart.js
GET /health  >  {"status":"ok","version":"0.1.0","demo_enabled":true}
```

Expected local web artifacts and selected actual development health response. This does not prove Docker, native signing or production security.

### What should work now

- [ ] Validate configuration without deleting volumes

- [ ] Identify demo/cloud/secure-cookie production changes

- [ ] Record which container/CI/native checks you actually ran

## Common mistakes

- [ ] Do not use a source screenshot as evidence that hosted CI or containers ran.

- [ ] Never delete Docker volumes just to restart a development service.

## Challenge to finish this lesson

### Build a release without false deployment claims

- [ ] Validate configuration without deleting volumes

- [ ] Identify demo/cloud/secure-cookie production changes

- [ ] Record which container/CI/native checks you actually ran

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 37.1 - No template credentials

What to do: Provide strong secrets through .env locally and a secret manager in deployment.

![Expected result](images/2a50e11e02807c951b23cac9af91554d9420ce0ecfaa7fdbf48dbbb47347d471.png)

Expected result: No template credentials

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 37.2 - Schema ready before API

What to do: Run PostgreSQL/pgvector plus an explicit migration actor; Redis/MinIO remain future wiring in the current baseline.

![Expected result](images/6df8893d04cb03b4d0f1735ab1f113f2e2bba769cd58c411523eb7e00efc0e18.png)

Expected result: Schema ready before API

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 37.3 - Only checked code promoted

What to do: Run formatting/lint/tests/migrations/build gates before promoting a release.

![Expected result](images/af9a103ff8d8676b7cc0e287f3422d010b7cc84937811923c547e50f9d347bb6.png)

Expected result: Only checked code promoted

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 37.4 - Secure cookie transport

What to do: Use same-origin HTTPS for web/API, secure cookies, approved origins and unbuffered SSE.

![Expected result](images/0b30dfb71d0cc5ae1c4b0fbe320c0cf943dd80d4ebadaf9032a3ad3493c8a1c9.png)

Expected result: Secure cookie transport

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 37.5 - Production readiness work

What to do: Add distributed quotas, budgets, observability and tested backups before exposing sensitive accounts/paid inference.

![Expected result](images/853ce0c8a611e305d8771828611228d9cb1fc97e51cd73ff176cfde7fb9f33eb.png)

Expected result: Production readiness work

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does a CI YAML file prove that hosted CI passed?

- [ ] A. Yes, if indentation is valid

- [ ] B. Only if it names three jobs

- [ ] C. No, inspect an actual execution result

Hint: Docker is not needed for the SQLite course baseline; never use down -v as a routine restart.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/37

## Answer - read after trying

Correct answer: C

Configuration is a plan; execution evidence must come from the actual target environment.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

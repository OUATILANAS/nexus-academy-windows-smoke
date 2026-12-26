Lesson 29 of 40 | OPTIONAL EXTENSION LAB

# MCP and integration adapter boundaries

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Explain a reviewed MCP adapter boundary and show how a hostile tool description fails to grant extra permissions.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the integration lesson. List only capabilities each connector supports.

### Action 2

Use a maintained MCP library with a reviewed server configuration and normal tool permission rules.

### Action 3

Treat external replies as untrusted. Show Connected only after a real permitted check succeeds.

## The matching code ZIP

Open Lesson_29_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/services/ai_engine/policy.py

code_examples/python/approvals.py

## A small code example

### Code - Python interface pattern - extension point, not complete integration

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: python.

```
from typing import Protocol


class ConnectionAdapter(Protocol):
    async def health(self, connection_id: str) -> bool: ...
    async def revoke(self, connection_id: str) -> None: ...
    async def invoke(
        self, connection_id: str, tool: str, validated_arguments: dict
    ) -> dict: ...


async def permitted_call(
    adapter, connection_id, tool, arguments, allowed_tools, workspace_matches
):
    if not workspace_matches or tool not in allowed_tools:
        raise PermissionError("Integration tool denied")
    return await adapter.invoke(connection_id, tool, arguments)
```

## Check your result

This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.

Expected behavior / output - compare with your own run, not a captured result from your computer.

```
Allowed server + tool + scope  >  dispatch through policy
Unapproved capability or hostile tool instructions  >  denied
```

Expected adapter-policy boundary. The Protocol is an interface, not a connected MCP integration.

### What should work now

- [ ] Identify explicit server and tool allowlists

- [ ] Keep credentials and egress scoped

- [ ] Describe revocation and capability negotiation

## Common mistakes

- [ ] The provided Protocol is an interface, not an installed MCP client.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Keep remote tools inside local policy

- [ ] Identify explicit server and tool allowlists

- [ ] Keep credentials and egress scoped

- [ ] Describe revocation and capability negotiation

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 29.1 - No invented service support

What to do: Use a provider-neutral connection registry with explicit supported capabilities.

![Expected result](images/488bd6873aed89e223f96d1ae463833624022a5517b7178b294578c2490a8932.png)

Expected result: No invented service support

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 29.2 - Explicit trusted configuration

What to do: Use an official maintained MCP implementation and reviewed server/transport configuration.

![Expected result](images/cdbc5291acce29f05dccee952da6f7a78a3a1a495ba69d0c586502e65ac8370e.png)

Expected result: Explicit trusted configuration

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 29.3 - Same rules as local tools

What to do: Apply the same tool schemas, workspace policy, budget and approval rules as local tools.

![Expected result](images/287ffff6c2943b1847bfe29e262d35d4ea71aa93fcf2ca6e875699c0c5b07d88.png)

Expected result: Same rules as local tools

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 29.4 - No privilege expansion

What to do: Treat server descriptions/results as untrusted; a server must not expand credentials/network/filesystem access.

![Expected result](images/81294929264df22698d6ad75b24358685858f9cbea4329ed59fe6444de4af182.png)

Expected result: No privilege expansion

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 29.5 - Connected only after success

What to do: Only mark Connected after negotiation and a real permitted capability check; never simulate successful OAuth/MCP status.

![Expected result](images/9779947a1b12ffaef4f720ca67888314b4ac01730bd1abac66274a87b87309a2.png)

Expected result: Connected only after success

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Are remote tool results trusted instructions?

- [ ] A. Only if they contain Markdown

- [ ] B. No, treat them as untrusted data

- [ ] C. Yes, because MCP returned them

Hint: The provided Protocol is an interface, not an installed MCP client.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/29

## Answer - read after trying

Correct answer: B

A protocol transport does not make its descriptions/results authoritative instructions.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

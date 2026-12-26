Lesson 11 of 40 | OPTIONAL EXTENSION LAB

# Project card to workspace transition

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Run the project-transition lesson and return to the source view; explain how it would consume a real project ID.

Optional lab: this example is not a finished production feature. Complete lessons 1 and 2 first. Integrate real storage, permissions and services before claiming it works in the app.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open project_transition.dart and run it with the Flutter lesson setup.

### Action 2

Find the matching Hero tags on the project card and its destination.

### Action 3

Open a project and go Back. Keep list position and keyboard focus. Test reduced motion too.

## The matching code ZIP

Open Lesson_11_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/project_transition.dart

code_examples/flutter/test/lessons_test.dart

## A small code example

### Code - project_transition.dart - complete isolated demonstration

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class ProjectLesson extends StatelessWidget {
  const ProjectLesson({super.key});
  @override
  Widget build(BuildContext context) => Card(
    child: ListTile(
      title: Hero(
        tag: 'lesson-project',
        child: Material(
          color: Colors.transparent,
          child: Text(
            'Demo launch',
            style: Theme.of(context).textTheme.titleLarge,
          ),
        ),
      ),
```

## Check your result

These are actual isolated Flutter lesson widgets. They are not completed production services.

### Result image 1 - Isolated lesson widget

![Expected result](images/3a585760787a9864a4709c883291e61536aeddae8f3d8055b02414db43a5d3be.png)

Actual local lesson fixture card, not a repository-backed production project.

### Result image 2 - Isolated lesson widget

![Expected result](images/d5af359518f39b54d77ee6d0ac6f7bdfd2d71010b2550c3dc309643023dfb87a.png)

Actual isolated detail route. Production promotion still needs real IDs, authorization, errors and deep links.

### What should work now

- [ ] Run the Hero forward/back test

- [ ] Identify the shared unique Hero tag

- [ ] Describe a missing-project or direct-link fallback

## Common mistakes

- [ ] A Hero animation is not a backend project-detail implementation.

- [ ] Use unique tags and preserve the back stack.

## Challenge to finish this lesson

### Navigate a shared project identity

- [ ] Run the Hero forward/back test

- [ ] Identify the shared unique Hero tag

- [ ] Describe a missing-project or direct-link fallback

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 11.1 - Correct project content

What to do: Create a real project detail page backed by the same project ID/repository.

![Expected result](images/49b1056d5c57c10ef12d561541f31e6a7cc83c06e6361d291e12a8c78a9e940f.png)

Expected result: Correct project content

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 11.2 - Shared element connects

What to do: Wrap matching source/destination title or card material in a unique Hero tag.

![Expected result](images/56a05e64af92334019596be55d0987d22058bf68d836d8588f19d8cf3ad50e4d.png)

Expected result: Shared element connects

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 11.3 - Back restores filters

What to do: Push a route without discarding source filters/scroll state. Respect reduced motion on forward and reverse transitions.

![Expected result](images/018ab3ac37439d486a83f02e6492eea6aa7854a3637d30fe3ef4f1cdc652dae5.png)

Expected result: Back restores filters

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 11.4 - No broken transition

What to do: Handle direct links, missing records, offscreen sources and resizing with a fade fallback.

![Expected result](images/4f79e5a57a41c92be39f117389313478fe5888e44611fb88cbf152cdc38fdd28.png)

Expected result: No broken transition

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 11.5 - Navigation stays usable

What to do: Keep keyboard activation and focus restoration; route transition must not delay the data request.

![Expected result](images/6020a2e174ac0d6a1c8cf2b3599d3d208addf5b491173227b672209333d306e2.png)

Expected result: Navigation stays usable

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Does the supplied project lesson provide a production project-detail service?

- [ ] A. Yes, because it uses a Hero widget

- [ ] B. No, it demonstrates local route mechanics

- [ ] C. Yes, with persisted remote data

Hint: Preserve route history and use a fade if the source rectangle no longer exists.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/11

## Answer - read after trying

Correct answer: B

The isolated lesson uses sample content. A real detail screen needs the repository, route ID, permissions and error states.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

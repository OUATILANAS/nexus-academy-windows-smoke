Lesson 07 of 40 | CORE PATH

# Themes, adaptive screens and UI states

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Inspect the real app at phone, tablet and desktop widths and document one difference in navigation at each.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the theme files and find the shared colors, spacing and font sizes.

### Action 2

Resize the browser from desktop to phone width. Check the layout adapts.

### Action 3

Check loading, empty, error and saved states. Errors need Retry, and controls must work with the keyboard.

## The matching code ZIP

Open Lesson_07_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/apps/flutter_app/lib/app/theme.dart

project_reference/apps/flutter_app/lib/app/shell.dart

code_examples/flutter/lib/motion_widgets.dart

## A small code example

### Code - A minimal adaptive composition - integration pattern

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
LayoutBuilder(
  builder: (context, box) {
    final wide = box.maxWidth >= 1100;
    return Row(children: [
      if (wide) const SizedBox(width: 224, child: Text('Navigation')),
      Expanded(child: activeWorkspace),
      if (wide && contextOpen)
        const SizedBox(width: 276, child: Text('Context')),
    ]);
  },
)
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

Three-panel actual app, with navigation, reading/work area and context.

### Result image 2 - Actual app screenshot

![Expected result](images/aa5febfbb8c8ec21063c48e91aae38b13ce1d30d256e0523bc4925b34c75a761.png)

The same isolated demo on a 390px viewport; navigation and content reflow instead of simply shrinking the desktop.

### What should work now

- [ ] Check a 320px viewport for horizontal overflow

- [ ] Increase text size and check form actions

- [ ] Compare light and dark theme readability

## Common mistakes

- [ ] Do not hide essential actions just to make a phone screenshot fit.

- [ ] Check enlarged text as well as one fixed screen width.

## Challenge to finish this lesson

### Review three responsive sizes

- [ ] Check a 320px viewport for horizontal overflow

- [ ] Increase text size and check form actions

- [ ] Compare light and dark theme readability

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 07.1 - Readable consistent surfaces

What to do: Define color/spacing/type tokens once, with stable readable dark/light surfaces.

![Expected result](images/7ac2cc89d83693b10a1665ef1ab735c42cbd4e0a342d285ec7417ef69378e2a7.png)

Expected result: Readable consistent surfaces

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 07.2 - Panels adapt to space

What to do: Lay out based on available constraints, not only device labels; desktop can show three panels, mobile needs focused flows.

![Expected result](images/dc8c42689135725a7b850559878fba4781c5f9260ed89d786425d50d94127730.png)

Expected result: Panels adapt to space

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 07.3 - Real state is visible

What to do: Every feature needs loading, empty, error, offline and confirmed data/success states.

![Expected result](images/bf95f33784e6c2528cb573f655a6232b7aa3275739bb43ef4bb5d0e81420dc6f.png)

Expected result: Real state is visible

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 07.4 - Static content stays still

What to do: Use real async flags; never show loading shimmer on already-loaded static content.

![Expected result](images/9da67bd613fdaf6427ac62fafe3fbde56c06ea859beb6de06440d7c98fe3b328.png)

Expected result: Static content stays still

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 07.5 - Action remains reachable

What to do: Give errors a retry action and keep semantics/keyboard focus accessible.

![Expected result](images/19139204766297468caa404923103ab988bfc722924409861dfa7e7c4e8f6a47.png)

Expected result: Action remains reachable

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What should determine an adaptive panel layout?

- [ ] A. Only a device-name string

- [ ] B. The number of records in the database

- [ ] C. Available content constraints

Hint: Check error, empty and loading states as well as populated views.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/7

## Answer - read after trying

Correct answer: C

LayoutBuilder constraints account for the actual space remaining after panels and browser resizing.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

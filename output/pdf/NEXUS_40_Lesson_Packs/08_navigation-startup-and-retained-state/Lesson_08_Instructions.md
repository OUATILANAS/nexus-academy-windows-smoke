Lesson 08 of 40 | CORE PATH

# Navigation, startup and retained state

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Type a draft, change tabs, return and then open Core space without losing text or keyboard access.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open app.dart. Follow how the app restores a login session and selects the first page.

### Action 2

Type in a draft, change pages and return. Check the draft remains.

### Action 3

Test Back, direct links and resizing. Hidden pages should not keep animating or take keyboard focus.

## The matching code ZIP

Open Lesson_08_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

project_reference/apps/flutter_app/lib/app/app.dart

project_reference/apps/flutter_app/lib/features/onboarding/startup_intro.dart

project_reference/apps/flutter_app/lib/app/shell.dart

## A small code example

### Code - app.dart - current top-level widget/session gate

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
class NexusApp extends ConsumerWidget {
  const NexusApp({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) => MaterialApp.router(
    title: 'Nexus AI',
    builder: (context, child) => MotionHost(child: StartupIntro(child: child!)),
    debugShowCheckedModeBanner: false,
    theme: nexusTheme(Brightness.light),
    darkTheme: nexusTheme(Brightness.dark),
    themeMode: ref.watch(themeProvider),
    routerConfig: ref.watch(routerProvider),
    localizationsDelegates: GlobalMaterialLocalizations.delegates,
    supportedLocales: const [Locale('en')],
  );
}

class SessionGate extends ConsumerWidget {
  final String path;
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/4565caf2de69c7d267d01a5ac6488af385a3e27e8ffd12dc708c20cf45754b13.png)

Actual Knowledge view reached through the shared shell. Verify your own draft and scroll retention separately.

### What should work now

- [ ] Verify a draft survives a tab switch

- [ ] Check back navigation from Core space

- [ ] Confirm inactive screens do not keep continuous ticks active

## Common mistakes

- [ ] Inspect SessionGate, StartupIntro and the retained shell.

- [ ] Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.

## Challenge to finish this lesson

### Keep a draft through navigation

- [ ] Verify a draft survives a tab switch

- [ ] Check back navigation from Core space

- [ ] Confirm inactive screens do not keep continuous ticks active

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 08.1 - Sign-in is not delayed

What to do: Let session restoration start independently of the optional skippable introduction.

![Expected result](images/7f74bee97427f77b173bf50bf238eb44aeadd68623630abd73458fae1151e6e3.png)

Expected result: Sign-in is not delayed

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 08.2 - Expired session: sign-in

What to do: Protect the destination based on actual session state, not a client flag stored in preferences.

![Expected result](images/e4c72fe5bb0d8536faa1bcbbd5e25c122a419dc720d77e228937c3eac6da8bfe.png)

Expected result: Expired session: sign-in

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 08.3 - Draft stays mounted

What to do: Keep visited screens/drafts mounted but disable tickers, focus and Hero participation when inactive.

![Expected result](images/5bddab7d284f51a5c345f67c7463ea9060d9d0f0d71d811e2d2e1d67dcb21ecb.png)

Expected result: Draft stays mounted

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 08.4 - No duplicate Hero tags

What to do: Use GoRouter page keys for pushes and maintain unique Hero tags.

![Expected result](images/3bad0aaf6d4ba6bc1561fef61c70d6fc79b8630a72b2c1a61159a72a5a8caa03.png)

Expected result: No duplicate Hero tags

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 08.5 - State survives transitions

What to do: Test deep links and back navigation while streaming, editing and resizing.

![Expected result](images/b275cbe9e6e263a2ff353ee915f2accb660ca2431bf4043b3007bd2474fa49b3.png)

Expected result: State survives transitions

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

Should a splash animation block session restoration?

- [ ] A. Only on desktop

- [ ] B. No, restoration should run independently

- [ ] C. Yes, until every particle converges

Hint: Inspect SessionGate, StartupIntro and the retained shell.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/8

## Answer - read after trying

Correct answer: B

The intro is optional presentation. Authentication must not wait for it.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

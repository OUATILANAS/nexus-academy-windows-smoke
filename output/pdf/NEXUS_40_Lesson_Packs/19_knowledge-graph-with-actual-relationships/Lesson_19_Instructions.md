Lesson 19 of 40 | CORE PATH

# Knowledge graph with actual relationships

Read this PDF. Use the matching ZIP. Check the real result before moving on.

## Your goal

Inspect a graph node and describe exactly what its connected edge represents.

## Before you start

Keep one working project folder. Do not create a new application for every lesson. The original NEXUS source stays unchanged in these packs.

First visit? Open 00_START_HERE in the main folder. Extract the student starter once. You need Python 3.12 and Flutter 3.32.8. No uv tool, Docker or paid AI key is needed for the beginner launch.

Open the code files listed below only when you need them. You can keep the app running while studying. Reference lessons and optional labs can be revisited later.

## Follow these actions in order

Complete one action at a time. Keep this PDF open next to your project. Use the files in your working project; the lesson ZIP is a reference copy.

### Action 1

Open the graph lesson. Use only authorized records and real stored relationships.

### Action 2

Try pan, zoom and node selection. Keep graph positions separate from the screen view.

### Action 3

Offer a readable list and reduced-motion support. Stop movement when the layout settles.

## The matching code ZIP

Open Lesson_19_Code.zip. Start with LESSON_README.md. Files keep their original paths. For lessons 1 and 2 the full starter is included. Later packs contain only selected lesson references; use the shared starter as the running app.

code_examples/flutter/lib/event_views.dart

project_reference/apps/flutter_app/lib/features/knowledge/knowledge_graph.dart

## A small code example

### Code - event_views.dart - graph-only classes

Exact excerpt from the guide. This is for reading, not a replacement for the full source file. Open the complete file from the ZIP before editing it. Language: dart.

```
class KnowledgeEdge {
  const KnowledgeEdge(this.from, this.to);
  final String from, to;
}

class RelationshipView extends StatelessWidget {
  const RelationshipView({super.key, required this.nodes, required this.edges});
  final Map<String, String> nodes;
  final List<KnowledgeEdge> edges;
  @override
  Widget build(BuildContext context) {
    final selected = Map.fromEntries(nodes.entries.take(100));
    final rows = (selected.length / 4).ceil();
    return Semantics(
      label: selected.values.join(', '),
      child: InteractiveViewer(
        minScale: .5,
        maxScale: 3,
```

## Check your result

These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.

### Result image 1 - Actual app screenshot

![Expected result](images/cdee0ec19cae25f433d47a5dd928f3453aa7b569e6a4e76420138c5d0e35400b.png)

Existing graph edges represent workspace membership, not verified semantic similarity.

### Result image 2 - Isolated lesson widget

![Expected result](images/14d5a357f44c004bf91dcde7c1539e883684ddff7b7e74f996d025961e5b3e91.png)

Actual Flutter widget with supplied fixture nodes and edges; no semantic inference is claimed.

### What should work now

- [ ] Identify workspace membership in the existing app

- [ ] Run the supplied graph fixture test

- [ ] Distinguish an explicit persisted relation from an inferred suggestion

## Common mistakes

- [ ] Do not invent graph edges to make a screenshot look interesting.

- [ ] Label fixture relationships and membership edges accurately.

## Challenge to finish this lesson

### Explain every graph edge

- [ ] Identify workspace membership in the existing app

- [ ] Run the supplied graph fixture test

- [ ] Distinguish an explicit persisted relation from an inferred suggestion

## Illustrated step-by-step checks

Use these pictures to understand the technical checks. They are teaching diagrams, not screenshots or proof that your app works. Read the action, compare the expected result, then check your own project.

### Step 19.1 - Only real relationships

What to do: Load authorized records and persisted edges; give each relationship a meaning and provenance.

![Expected result](images/c3e1f862b9db1a3c7d5548b918799e7c1e5cda14771acbb62eeb30027299e195.png)

Expected result: Only real relationships

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 19.2 - Bounded stable positions

What to do: Keep positions in graph coordinates and cap loaded neighborhoods.

![Expected result](images/1e54587620c1e8f8b8094a8210ba9eb8bd3ce145cf3b786cadca6daaa1805a40.png)

Expected result: Bounded stable positions

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 19.3 - Labels and list alternative

What to do: Paint only supplied edges with existing endpoints, label matching node positions and expose semantics/list alternatives.

![Expected result](images/c55452b753c8e8dd305554ae996114ca1e8b6895332c7b1b09e7e5adfaa053d6.png)

Expected result: Labels and list alternative

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 19.4 - Inspect actual record

What to do: Use InteractiveViewer for bounded pan/zoom; add selection/context and node expansion through repositories.

![Expected result](images/87889c2d4cb8fbb22089575999d955a1e0c6603b1b280a06528dca319e4b80bb.png)

Expected result: Inspect actual record

Self-check: explain or demonstrate this result in your own project before marking it complete.

### Step 19.5 - Reduced motion stays still

What to do: Animate layout only while active and stop physics once settled or reduced motion is enabled.

![Expected result](images/cfcb0d93dcc71180a9694070192a99e6e4d63b28dc4e6b9328893b9f7e1aa04c.png)

Expected result: Reduced motion stays still

Self-check: explain or demonstrate this result in your own project before marking it complete.

## Quick question

What do the current production constellation edges mean?

- [ ] A. Verified semantic similarity

- [ ] B. Agent communication

- [ ] C. Workspace membership

Hint: Use the accessible record list when canvas interaction is inconvenient.

Your notes: record what you tried, what worked and what still needs fixing.

Website lesson: https://nexus-build-academy.vercel.app/#/lesson/19

## Answer - read after trying

Correct answer: C

The current graph deliberately avoids invented semantic relationships. Future edges need provenance and persisted meaning.

## Finish only when

- [ ] You performed the practical challenge and verified the actual results.

- [ ] You checked the illustrated steps and understand the quiz answer.

- [ ] You recorded any unresolved error instead of marking it as success.

Progress is a self-check. These PDFs do not inspect student code or execute commands. No native-platform, production-service or paid-provider result is implied.

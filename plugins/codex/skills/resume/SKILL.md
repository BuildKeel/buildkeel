---
name: resume
description: "BuildKeel: Resume paused work: a unit, a change or a thread, by its ID, or pick from what is paused, the most recent first."
---

Whenever this command has you ask the user to pick from choices (such as step by step or all at once, or which way to go on), call BuildKeel's `ask` tool (`mcp__buildkeel__ask`) with the question and the choices, the recommended or default one first, and take its answer: never write the choices out as text for the user to type back. Only a review, where the user reads what you show and answers in their own words, is asked in plain text at the end of your reply. If `ask` says the session can't show a form, ask that question in plain text instead.

Resume paused work with the user: a unit or change, where it was left, or a thread, the exploration it holds.

The user typed: whatever follows $bk:resume in the user's message (nothing, if they typed only $bk:resume)

**Before anything else**, call the BuildKeel `query` tool with `view: "process"`, and do not show its result. If it says this repository is not set up for BuildKeel, tell the user so, and that $bk:init sets it up, then stop: ask nothing else. Otherwise go on straight away.

## What to resume

- **Nothing:** call `query` with `view: "paused"` and show the list as it is: each one with who paused it, when, and its next step, the most recent first. Ask which to resume, the most recent as the default. With nothing paused, say so.
- **An ID:** resume that one.

If the spec tree is behind its remote, say so and offer to pull it first (the default), so that work paused on another machine is here.

## A unit or change

Call `start_work` with its `id`.

- **Paused by someone else, or on another machine:** the result says whose work it was and when it was paused. Ask the user to confirm, in their words, such as "Take over Priya's work on TK-013, paused two hours ago?" Only once they confirm, call `start_work` again with `takeOver: true`: the work moves to them, and the handover is recorded. If they decline, change nothing.
- **Uncommitted changes:** handle them as $bk:build does.
- **Started:** show the brief it returns first: where things stand, the decisions and dead ends, the open questions, the next step, and any files left uncommitted on another machine. Then go on as $bk:build goes on with a unit or change it has started: ask how to build what is left.

## A thread

Call `query` with `view: "threads"` and its `id`. Show its brief: the idea, the approaches, the decisions and dead ends, the open questions, and the next thing to discuss, with whose thread it is when someone else kept it. Then let the conversation go where the user takes it: a thread has no stages and no approval. Pausing again adds to it, and capturing it with $bk:capture closes it.

Do not create or edit spec tree files yourself: the BuildKeel tools write every record.

---
name: stats
description: "BuildKeel: Show your own BuildKeel usage over a period: units finished, time to done, what the gates caught, suspects decided. Kept on this machine only."
---

Whenever this command has you ask the user to pick from choices (such as step by step or all at once, or which way to go on), call BuildKeel's `ask` tool (`mcp__buildkeel__ask`) with the question and the choices, the recommended or default one first, and take its answer: never write the choices out as text for the user to type back. Only a review, where the user reads what you show and answers in their own words, is asked in plain text at the end of your reply. If `ask` says the session can't show a form, ask that question in plain text instead.

Show the user their own use of BuildKeel in this spec tree, from the record kept on their machine. The record holds IDs, types, outcomes and times, never artifact text or code, and nothing is ever sent anywhere.

The user typed: whatever follows $bk:stats in the user's message (nothing, if they typed only $bk:stats)

**Before anything else**, call the BuildKeel `query` tool with `view: "process"`, and do not show its result. If it says this repository is not set up for BuildKeel, tell the user so, and that $bk:init sets it up, then stop: ask nothing else. Otherwise go on straight away.

## Choose the period

If the user typed a number of days, use it. If they typed off, on, delete or export, change the record as below.

If the user typed nothing, ask straight away: "Which period?" Offer the choices with BuildKeel's `ask` tool (`mcp__buildkeel__ask`):

1. **The last 30 days** (the default, listed first).
2. **The last 7 days.**
3. **All of it.**
4. **Change the record:** turn recording off or on, delete it, or export it.

## Show it

Call the BuildKeel `query` tool with `view: "stats"` and `days` (leave `days` out for all of it). Show the result as it is: it opens with what the period comes to, then the details. In a Spec-driven tree it counts changes and what finishing them reported, in place of gate figures.

## Change the record

Only on the user's request, with the BuildKeel `manage` tool and `action: "usage"`:

- **Off:** `usage: "off"`. Nothing new is recorded; everything else works as before.
- **On:** `usage: "on"`.
- **Delete:** say that it deletes the record on this machine and cannot be undone, and ask for an explicit yes; then `usage: "delete"`.
- **Export:** ask where to write the file, suggesting `~/buildkeel-usage.jsonl`, then `usage: "export"` with that `path`.

Show the result as it is.

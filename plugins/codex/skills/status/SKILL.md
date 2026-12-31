---
name: status
description: "BuildKeel: Show the overview: the tree with each artifact's state, work in progress, claims, coverage gaps, unpushed approvals, commits with no unit, and what can be started next."
---

Whenever this command has you ask the user to pick from choices (such as step by step or all at once, or which way to go on), call BuildKeel's `ask` tool (`mcp__buildkeel__ask`) with the question and the choices, the recommended or default one first, and take its answer: never write the choices out as text for the user to type back. Only a review, where the user reads what you show and answers in their own words, is asked in plain text at the end of your reply. If `ask` says the session can't show a form, ask that question in plain text instead.

Call the BuildKeel `query` tool with `view: "status"`.

Show the user the result as it is, keeping its indentation, which shows the hierarchy. Do not summarize or reorder it. If it lists problems or files changed outside BuildKeel, show them with their fixes.

If it lists work waiting for review, or decisions to review or ok for now, say what each needs: the user's answer, which you save with the `review` tool and `action: "decide"` only from their own words; call `query` with `view: "decisions"` to show them all.

If it lists claims on this machine, end by saying that a claim can be released before its unit is finished. Release one only when the user asks for it: call the BuildKeel `manage` tool with `action: "release"` and the unit's `id`, and show the result.

If the result says this repository is not set up for BuildKeel, tell the user how to set it up with $bk:init.

In a Spec-driven tree, the result ends with an offer to review the active change. Ask, with BuildKeel's `ask` tool (`mcp__buildkeel__ask`): **Review <ID> now** (the default) or **Not now**. To review, call `finish_work` without `apply`, review as its result says, and report your judgment; do not finish the change unless the user asks.

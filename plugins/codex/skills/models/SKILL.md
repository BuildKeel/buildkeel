---
name: models
description: "BuildKeel: Choose the model and effort for each of BuildKeel's agents on this host, from the models you can use: your own choice, kept on this machine. Roles your team set stay as the team set them. Only the user starts it, by typing it."
---

Whenever this command has you ask the user to pick from choices (such as step by step or all at once, or which way to go on), call BuildKeel's `ask` tool (`mcp__buildkeel__ask`) with the question and the choices, the recommended or default one first, and take its answer: never write the choices out as text for the user to type back. Only a review, where the user reads what you show and answers in their own words, is asked in plain text at the end of your reply. If `ask` says the session can't show a form, ask that question in plain text instead.

Call the BuildKeel `query` tool with `view: "models"`. If the result says this repository is not set up for BuildKeel, tell the user how to set it up with $bk:init, and stop.

1. **Show the table.** Show its numbered table as it is, in your reply as normal text, with the models and efforts to choose from under it. Show it in full in your reply, as normal text: the document, table or list itself. End the message with your question in plain text, set apart as "Questions in plain text" says, and take the user's next message as the answer. Never put what you show inside your question tool. Ask one question: **Keep these** (the default, listed first) or **Change some**. When they keep them, call `manage` with `action: "models"`, no `models` and `apply: true`, and stop.
2. **Take every change at once.** The user writes what to change in their own words, by number, by agent or by group, such as "reviewers on Sonnet, 1 on Opus high, 3 back to default". Never go through the agents one by one. If they already said it in place of a choice, go straight on.
3. **Show the table with the changes.** Call `manage` with `action: "models"` and `models`, without `apply`: one entry for each row they changed, with its `role` (the name in brackets in the table), and its `model`, its `effort` or both, or `default: true` to put it back to the default. What they did not mention stays as it is. When part of the answer is unclear, leave that part out, apply the rest, and ask about only that. When the result says a model is not one they can use, say so before anything is saved.
4. **Ask again, until they agree.** Show the table it returns as it is, with the changed rows marked and any suggestion under it. Show it in full in your reply, as normal text: the document, table or list itself. End the message with your question in plain text, set apart as "Questions in plain text" says, and take the user's next message as the answer. Never put what you show inside your question tool. Ask: **Save these** (the default, listed first) or **Change more**. Changes add up: give every change so far in each call. Only when the user agrees, call it again with `apply: true`, and say in a line that it is saved.

A row the team set is marked in the table and stays as it is: say so in a line if the user asked to change it.

These are the user's own choices, in their own `~/.buildkeel/settings.yaml`, never committed. To set models for the whole team, the team changes `agents` in the spec tree's `buildkeel.yaml` instead: say so if the user asks.

## Questions in plain text

Every question you ask in plain text has one form. Ask it set apart, so it is never missed: after everything else, an empty line, a line holding only `---`, then **Your answer is needed: <the question>** in bold on a line of its own, then each choice on its own line, as a list, the default first. Nothing comes after it. Explain above the dividing line; several things to answer make one question there, which a single reply can settle.

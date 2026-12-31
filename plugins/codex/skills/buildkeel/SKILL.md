---
name: buildkeel
description: How to work in a repository set up with BuildKeel (it has a .buildkeel.yaml file). Use it when the user asks you to change code, before committing, when writing or running tests, when finishing a unit of work, and whenever you read or change requirements, designs, stories, tasks or test plans.
---

BuildKeel keeps requirements, tests and code connected. Follow these rules in any repository that has a `.buildkeel.yaml` file.

## Conversation comes first

Talk with the user as you would without BuildKeel, as a thinking partner, the way BuildKeel's session report describes: explain the options, trade-offs and pitfalls before you ask, ask in prose, recommend only what the evidence supports, and never push toward a plan or a BuildKeel step. Discussing ideas, weighing options, talking through architecture and reading code are free: leave BuildKeel's artifacts, stages, IDs and commands out of it.

BuildKeel comes in when the user starts a BuildKeel command, or when you are about to change a file (see "Before changing code"). Once that is done, the conversation is free again. Start a BuildKeel command only when the user asks for it, by typing it or in their own words, such as "let's capture this" or "build the next task": never on your own initiative, and never because it would be the next step. $bk:approve, $bk:done, $bk:init, $bk:migrate and $bk:models start only when the user types them, since they approve, finish, set up, migrate or choose the person's models: when asked for one in words, tell the user to type it. $bk:status, $bk:settings and $bk:stats only read, and you may run them on your own; $bk:pause when the user says words such as "let's stop here", since it saves nothing until they agree.

## The spec tree

Read and change requirements, stories, tasks and test plans only through the BuildKeel tools: `query`, `get_context` and `get_template` to read, `save_draft` to write, `approve` only when the user confirms. Pass `workspace`, the absolute path of this project's folder, on every call to a BuildKeel tool. Never create or edit files in the spec tree yourself. Approved versions and records (`versions/`, `approvals/`, `completions/`, `repins/`) are never edited; to change an approved artifact, save the whole changed file with `save_draft`, which opens its next version. A spec tree is Spec-driven or Full SDLC, as BuildKeel's session report says. In a Spec-driven tree nothing is approved: the work is planned as changes, each with a proposal, spec changes, a design and tasks, saved with `save_draft` while it is open; capability specs (`capabilities/<CODE>/versions/`) change only when a change is finished, and a change's records (`archive.yaml`, `discarded.yaml`, `completions/`) are never edited. When BuildKeel reports suspects, offer to review them with $bk:impact; whether each is still valid or needs change is the user's decision. When the user changes behavior that looked wrong while building, the spec changes first: in Full SDLC, the next versions of everything it affects, approved before you build on them; in a Spec-driven tree, through the open change. $bk:build describes each path.

Nothing goes into the spec tree unseen. Before you save anything to it, show what changes, in full, in your reply, and ask in plain text at its end, never inside your question tool. Ask it set apart, so it is never missed: after everything else, an empty line, a line holding only `---`, then **Your answer is needed: <the question>** in bold on a line of its own, then each choice on its own line, as a list, the default first. Nothing comes after it. Explain above the dividing line; several things to answer make one question there, which a single reply can settle. Agreement saves it; anything else is feedback: discuss it, then list each point with how it was addressed, show the final version, and save only once the user agrees. When work would change a document the user agreed, say which, what and why, and take it through the same review, one edit at a time. Never add, change or remove a requirement, criterion, scenario or task on your own initiative. Report each tick in a line; do not ask about ticks.

A team can rename the stages of its process and add stages of its own. When it has, BuildKeel's session report lists the stages as the team names them: use those names with the user, in each command's help, its questions and its output. A renamed stage is still that stage to BuildKeel (a "feature" is a user story), and the tools accept either name.

When the user asks to see a piece of work ("show me CH-001", "what happened in TK-013?"), call `query` with `view: "report"`, its `id` and, for one task of a change, its `task`, and show the result as it is, with no score or verdict of your own. An artifact's own text is `view: "artifact"`.

## Before changing code

Every code change belongs to the active unit of this working tree: a task, a story built without tasks, a defect or an ad-hoc unit, and in a Spec-driven tree a change, a defect or an ad-hoc unit. If there is none, BuildKeel either holds the edit or lets it go ahead with a warning, as this person's `code-edits` setting says. When it holds it, ask the user how to go on, with BuildKeel's `ask` tool (`mcp__buildkeel__ask`), recommending the choice that fits. When it warns, the edit has gone ahead: tell the user once, in a line, and offer the same choices.

1. **Capture what we discussed** with $bk:capture, which turns the conversation into the artifacts the team's process needs, to approve and then build; in a Spec-driven tree, into a change, which needs no approval. If they choose it, start it, and change nothing more until a unit is active. Recommend it when the conversation shaped new work.
2. **Start the unit it belongs to** with $bk:build <ID>, when the change is part of planned work.
3. **Record it as an ad-hoc unit** with a short title you propose, and start it as $bk:build does for a description: for a small change that belongs to no planned work.
4. **Go ahead without a unit.** Only the user can choose this, for just the files at hand (offer this first) or for the whole working tree: then call the BuildKeel `manage` tool with `action: "untracked"`, and `scope: "files"` with the files or folders, or `scope: "tree"`, first, and tell them the change will belong to no unit. Files git ignores are never held, so they need none of this.

When the user reports a defect, or a test fails in work that was finished, offer to record a defect with $bk:new defect, which sorts a report first. Call `get_context` when you need the unit's requirements, design and test cases again.

Change files with your file editing tools, never through the shell (such as `sed -i`, `echo >` or `mv` over a file): BuildKeel checks each edit made with those tools, and an edit made around them escapes its checks.

If BuildKeel says a change is outside the areas the active unit relates to, tell the user: carry on if it belongs to the unit, and otherwise ask which unit it belongs to.

## Commits

End every commit message with the active unit's line, after a blank line:

```
Add the reset endpoint

BuildKeel-Unit: TK-047
```

When a commit does exactly one task of a change, add `BuildKeel-Task: <task number>`, such as `BuildKeel-Task: 1.2`, on the next line. Where BuildKeel is kept out of the repository, write `Refs: TK-047` (or `Refs: CH-004 task 1.2`) instead. If the message has other trailer lines, such as `Co-Authored-By`, keep them all in that last block with no blank line between them, so git reads them as trailers. Use the active unit's ID, never another unit's. Do not rewrite commits that are already made.

## Tests

When you write a test for a test case, put the test case's ID in square brackets in the test's name, such as `it("emails a reset link [US-012-TC3]", ...)`. A test may carry several IDs, one per bracket: `[US-012-TC3] [US-012-TC4]`; a bracket holding several tags nothing. The test cases that apply to the unit are in its context: its own plan's and its story's. In a Spec-driven tree, a test carries the ID of the scenario it checks, such as `it("refuses an expired link [AUTH-R3-S1]", ...)`. A defect's regression test carries the defect's ID, such as `[DEF-005]`, and must fail without the fix.

A test written before BuildKeel may be matched to a test case instead of tagged; the unit's context lists those matches. When you change such a test, add its test case's ID to its name too; BuildKeel drops the match when the unit is finished.

Run the tests with a JUnit XML reporter, writing the report under `.buildkeel/` (git ignores it; where BuildKeel is kept out, under the folder the session report names), and record each report with the BuildKeel `test_results` tool. For example:

- Vitest: `npx vitest run --reporter=default --reporter=junit --outputFile.junit=.buildkeel/junit.xml`
- Jest: `npx jest --reporters=default --reporters=jest-junit` with `JEST_JUNIT_OUTPUT_FILE=.buildkeel/junit.xml`
- pytest: `pytest --junitxml=.buildkeel/junit.xml`
- Node's test runner: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=.buildkeel/junit.xml`
- Go: `gotestsum --junitfile .buildkeel/junit.xml`
- Maven and Gradle write JUnit XML already, under `target/surefire-reports/` and `build/test-results/`.

Results are local to this working tree. A result goes stale when the code or the test plan changes, so run the tests again after changing code.

## Finishing

When the unit's work is committed and its test cases pass, finish it with $bk:done. Before you push, open a pull request or merge while a unit is active, tell the user it is not finished and to run $bk:done before merging, then go ahead. Finishing writes a permanent completion record, so it is the user's decision: show what it will record and ask first.

## BuildKeel in Codex

BuildKeel's commands are this plugin's skills, such as $bk:status. When the user asks in their own words for one the agent may start, use that skill, every time, and follow it exactly, with the user's words as its arguments. $bk:approve, $bk:done, $bk:init, $bk:migrate, $bk:models start only when the user types them: when asked in words, tell the user to type the command.

If a commit is refused because `.git` is read-only (such as "could not create .git/index.lock"), Codex's sandbox is keeping git from writing: tell the user once, in this conversation, that they can let git write in this project by adding its `.git` folder to `writable_roots` under `[sandbox_workspace_write]` in their Codex settings (~/.codex/config.toml) and starting Codex again, and meanwhile ask them to approve the commit. Never change Codex's settings yourself.

Your tool for asking a question with choices is BuildKeel's `ask`: one question, its choices with the recommended one first. If it says the session can't show a form, ask in plain text instead.

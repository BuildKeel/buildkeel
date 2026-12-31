<p align="center">
  <a href="https://buildkeel.ai">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://buildkeel.ai/brand/buildkeel-logo-horizontal-white.svg">
      <img src="https://buildkeel.ai/brand/buildkeel-logo-horizontal.svg" width="320" alt="BuildKeel">
    </picture>
  </a>
</p>

<h3 align="center">Engineering discipline at the speed of AI.</h3>

<p align="center"><b>Explore freely. Build properly.</b><br>
BuildKeel is a plugin for AI coding agents. It brings decades of engineering discipline into the agent, so what your team builds is planned first, checked by agents that didn't write it, and kept as your team's memory.</p>

<p align="center">
  <b>Works in</b> Claude Code · Codex · Pi · Cursor · Antigravity
</p>

<p align="center">
  <b><a href="#install">Install</a></b> · <a href="#built-in-checks-the-agent-that-wrote-it-never-grades-it">Built-in checks</a> · <a href="#the-agents">The agents</a> · <a href="#team-memory-a-guide-for-new-developers-a-guiding-light-for-agents">Team memory</a> · <a href="https://buildkeel.ai/docs/getting-started/">Your first change</a> · <a href="https://buildkeel.ai/demo/">Watch the demo</a> · <a href="https://buildkeel.ai/docs/">Docs</a> · <a href="https://buildkeel.ai">buildkeel.ai</a>
</p>

<table>
  <tr>
    <td width="33%" valign="top">
      <b>Explore freely, build properly</b><br>
      Try any idea in conversation or as a throwaway experiment. When one is worth keeping, a few minutes with your agent settles how it will be built.
    </td>
    <td width="33%" valign="top">
      <b><a href="#built-in-checks-the-agent-that-wrote-it-never-grades-it">Built-in checks at every stage</a></b><br>
      Every stage is checked by something other than its author, from the requirement to the finished code.
    </td>
    <td width="33%" valign="top">
      <b><a href="#team-memory-a-guide-for-new-developers-a-guiding-light-for-agents">A record that works twice</a></b><br>
      The record that shows what was built is also what every agent is briefed from. Proof for people, context for agents.
    </td>
  </tr>
</table>

One change, from idea to proof (an example, shortened):

```text
you      Reset links should expire. Let's think it through.
agent    Checks the code, lays out the options and their trade-offs, asks what is open.

/bk:capture
         CH-012 Reset links expire: a proposal, a spec change, a design, 4 tasks.
         One open question for you. Edge cases suggested, ranked by risk.

/bk:build CH-012
         Each task built by a fresh agent, then reviewed by agents that didn't write it.
         Break-it reviewer · Block · failing test
           A reset link still works after it has been used once.
           [ACCT-R2-S3] link_rejected_after_use: expected 410, got 200
         Pass · fixed and re-reviewed

/bk:done
         Final review against every requirement. Every finding answered.
         The record is written, against the exact versions it was built from.

you      (next month) Why do reset links expire after 30 minutes?
agent    Decided when the change was captured. Source: CH-012, the developer's own words.
```

## How it works

It starts as a conversation. You talk an idea through with your agent, exactly as you would without BuildKeel. Nothing gets in the way: no stages, IDs or forms appear until you ask for them. The agent checks facts in the code before asking you, and for a design choice it lays out two or three options with their trade-offs. Not sure the idea is worth building? Ask for a spike: throwaway code on its own branch.

When the idea is worth keeping, you capture it. The conversation becomes a written plan: why, what changes, the requirements it adds or alters with their scenarios, a design when the work makes decisions worth keeping, and tasks that each say how they will be verified. The agent asks instead of guessing. A separate agent suggests the edge cases you missed. You see every file in full before it is saved.

Then it is built. Each task is built by a fresh agent, given only that task's context, so the last task is built as carefully as the first. Each one is reviewed before the next starts, by agents that never saw the session that wrote it: one checks it against the spec, one rates the code, and one has a single job, to break it. A serious finding stops the task until it is fixed and reviewed again. If something is unclear, the run stops and asks you.

When it is done, the whole change gets a final review, every finding is answered, and the record is written: what was built, against which versions of its requirements, how it was tested, and who finished it. That record is what the next agent is briefed from. Months later, anyone can ask why the code is the way it is, and every point in the answer names its source.

The plan and the record are plain files in your own git repositories, next to your code or in a repository of their own.

## Built-in checks: the agent that wrote it never grades it

When one session writes the code, writes the tests and reports the result, you are taking the author's word for all three. In BuildKeel, every stage of a change is checked by something other than its author, from the requirement to the finished code. The checks come with the plugin and run as part of the work.

| What | How it is checked |
|---|---|
| Requirements, spec and plan | Fresh agents read them before the build for unanswered questions, gaps in the task plan, and missing edge cases ranked by risk |
| Tests | Every requirement is tied to its tests, and anything untested is listed. With TDD on, evidence from git shows whether each test failed before its code existed, whether the tests really depend on the code, and whether a test was weakened |
| Code | Adversarial review: agents that did not write the code check it against the spec, rate its quality, and try to break it |
| Later changes | When a requirement changes, only the work and tests that depended on it are flagged for rechecking |

What makes a check adversarial:

- **A different session.** Reviewers start from the written record, not the conversation.
- **A different job.** Each checker has one brief. One of them is told only to break the code.
- **A different model, if you choose one.** Where your coding tool allows it. Otherwise a different effort level.
- **Evidence, not assurance.** Whether tests failed first or were weakened is read from git.

Every finding must be fixed, set aside with a reason, or rejected with evidence. None can be ignored, serious findings block the task until it is re-reviewed, and each answer is written into the record.

**The checking harness advanced teams build for themselves, built in for every team.** See [Reviews and the fix loop](https://buildkeel.ai/docs/reviews/) and [TDD evidence](https://buildkeel.ai/docs/tdd/).

## The agents

BuildKeel brings ten agents of its own. Each starts in a fresh session with one job, and only the implementer and break-it write anything. By default every agent runs on your session's own model; `/bk:models` sets a model and effort for each role. See [Models and effort per role](https://buildkeel.ai/docs/models/).

| Agent | What it does | When it runs |
|---|---|---|
| Designer | Proposes one design for an interface that several tasks share, for comparison with others | `/bk:capture` |
| Readiness reader | Reads the agreed plan as the builder, the tester or the operator would, and lists the questions that person would ask | `/bk:capture` |
| Edge cases | Proposes up to five missing test cases or scenarios, ranked by risk | `/bk:capture`, `/bk:new` |
| Implementer | Builds one task, test first, from the context it is given | `/bk:build` |
| Spec reviewer | Checks one task's work against each requirement and scenario by ID | After each task, `/bk:review` |
| Quality reviewer | Reviews one task's diff by category, with a severity, file and line for each finding | After each task, `/bk:review` |
| Break-it | Writes tests that try to break the code, in its own worktree, and runs them | `/bk:build`, `/bk:done`, `/bk:review` |
| Final spec reviewer | Checks the whole change against every requirement and scenario by ID, including those that span tasks | `/bk:done`, `/bk:review` |
| Final quality reviewer | Reviews the whole change's diff, with a severity, file and line for each finding | `/bk:done`, `/bk:review` |
| Note checker | Checks that each drafted working note is supported by its source | At checkpoints and pauses |

## Team memory: a guide for new developers, a guiding light for agents

What your team learns is kept: its vocabulary, its rules, its hard decisions and the lessons about each part of the code. New developers get up to speed from it, and every agent is briefed from it. What the team learned yesterday briefs the developer and the agent today.

| Part | What it is |
|---|---|
| The playbook | The team's glossary, its practices for design, testing and review, and records of decisions that are hard to reverse |
| Notes on the code | Lessons tied to specific files, shown to whoever next changes those files |
| Working notes | Decisions and their reasons, constraints, dead ends and next steps, kept as the work goes |
| Answers to "why" | Ask in plain language why the code is the way it is. Every point in the answer names its source |
| The learning loop | When the same problem keeps recurring, a new team rule or note is proposed |

- **Sourced.** Every note names where it came from: someone's exact words, a file and line, or a record. A separate agent confirms that the source supports it.
- **There when needed.** The lessons about a file appear when someone is about to change it.
- **Agreed by people.** Nothing enters the team's playbook until a person agrees.

See [The playbook](https://buildkeel.ai/docs/glossary-practices-adrs/), [Notes on the code](https://buildkeel.ai/docs/heads-up-notes/) and [Working notes and threads](https://buildkeel.ai/docs/working-notes/).

## Two modes

- **Spec-driven** (the default): capability specs say how your system behaves, and each piece of work is a change to them. Nothing waits for a sign-off.
- **Full SDLC**: your team's stages, from business idea down through epics, user stories and tasks, with approvals and gates.

A team can start Spec-driven and move to Full SDLC later. See [Choose a mode](https://buildkeel.ai/docs/modes/).

## Install

You need a supported coding agent, Node.js 20 or later, and git. Check Node.js with `node --version`.

**Claude Code:** run these in Claude Code, and choose where to install it when asked.

```
/plugin marketplace add BuildKeel/buildkeel
/plugin install bk@buildkeel
```

**Codex:** run these in a terminal, then start Codex in your project, run `/hooks` and trust BuildKeel's hooks.

```sh
codex plugin marketplace add BuildKeel/buildkeel
codex plugin add bk@buildkeel
```

**Pi:** run this in a terminal, then start Pi in your project. Pi itself needs Node.js 22.19 or later.

```sh
pi install npm:buildkeel
```

**Cursor:** run this in a terminal, then quit Cursor and open it again.

```sh
npx buildkeel install --cursor
```

**Antigravity:** run this in a terminal, then quit Antigravity, open it again with your project and start a new conversation.

```sh
npx buildkeel install --antigravity
```

Then set up each repository once with `/bk:init`. Joining a repository that is set up already? Installing is all you need. To check it worked, run `/bk:status`.

For one project only, updating and removing, see [Install](https://buildkeel.ai/docs/install/).

## Your first change

Each step happens when you choose it.

1. **Set up.** `/bk:init` asks its questions one at a time, each with the default first. Nothing is written until you agree.
2. **Talk it through.** Explore the idea with your agent, as you do today.
3. **Capture.** `/bk:capture` turns the conversation into a plan, such as `CH-001`. Open questions come to you.
4. **Build.** `/bk:build CH-001` builds each task with a fresh agent and reviews it before the next one starts. Stop any time with `/bk:pause`, and carry on with `/bk:resume`, in a new session or on another machine.
5. **Finish.** `/bk:done` runs the final review, shows every finding with its answer, and writes the record.
6. **Ask why.** In a new session, ask in plain words why the code is the way it is. Each point names its source.

The whole walk-through is in [Your first change](https://buildkeel.ai/docs/getting-started/).

## When something goes wrong

- **"BuildKeel needs Node.js 20 or later":** install or update Node.js, then start a new session.
- **The `buildkeel` server is not connected in `/mcp`:** check that `node --version` works in the terminal you start your coding agent from, then start a new session.
- **Anything else:** see [Troubleshooting](https://buildkeel.ai/docs/troubleshooting/).

## What stays on your machine

Everything BuildKeel writes is a plain file in your own git repositories, or in `~/.buildkeel/` on your machine. It needs no server and no account. It sends no artifact content, code or usage anywhere. Its only network calls are git against your own remotes and, once a day, a request to the npm registry for its latest version number, which sends nothing about you or your work and can be turned off (see [Personal settings](https://buildkeel.ai/docs/settings/#personal-settings)).

## Commands

Commands are shown in Claude Code's form. In Codex, type `$bk:` in place of `/bk:`: `$bk:init`. In Pi, Cursor and Antigravity, use a hyphen: `/bk-init`.

| Command | What it does |
|---|---|
| `/bk:init` | Set up the plan, Spec-driven or Full SDLC, or point this repository at an existing one |
| `/bk:capture` | Turn what you discussed into a change, or the artifacts your process needs |
| `/bk:new` | Draft a change or an artifact, break a parent down, or record a defect |
| `/bk:onboard` | Document code from before BuildKeel, area by area |
| `/bk:approve` | Full SDLC: validate and approve an artifact, or a whole plan in one review |
| `/bk:build` | Build a change or a unit of work: all of it, or the next task; a small change described in words becomes an ad-hoc unit |
| `/bk:done` | Review and archive a change, or check the tests and record what was built |
| `/bk:review` | Review the work on a unit or change with fresh reviewers: its spec by ID, its code quality, and tests that try to break it |
| `/bk:pause` | Pause where you are, to pick it up in a new session or on another machine |
| `/bk:resume` | Resume paused work, by its ID, or pick from what is paused |
| `/bk:status` | Show the plan, work in progress, coverage gaps, what is not pushed and what to do next |
| `/bk:settings` | Show how the repository is set up: the mode, the process, every feature switch and the templates |
| `/bk:models` | Choose the model and effort for each of BuildKeel's agents |
| `/bk:impact` | Show what a change affects and resolve it |
| `/bk:stats` | Show your own usage, kept on your machine |
| `/bk:migrate` | Move a Spec-driven plan to Full SDLC, or upgrade a plan to a newer format |

## Documentation

Start with [Your first change](https://buildkeel.ai/docs/getting-started/). For the two modes, see [Choose a mode](https://buildkeel.ai/docs/modes/); on a codebase that already exists, [Start on existing code](https://buildkeel.ai/docs/onboarding/); for every feature, [Features](https://buildkeel.ai/docs/what-buildkeel-does/). Every guide is listed in the [documentation index](https://buildkeel.ai/docs/), and on [buildkeel.ai](https://buildkeel.ai/docs/).

## License

The plugin is free to use, in any organization and for any project. See [LICENSE](LICENSE). The open source components it includes are listed, with their licenses, in each package's `THIRD-PARTY-NOTICES`.

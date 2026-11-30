# BuildKeel for Claude Code, Codex, Pi, Cursor and Antigravity

BuildKeel keeps your specs, tests and code connected, and gives your coding agent that picture before it writes anything. It works in one of two modes, chosen for each spec tree:

- **Spec-driven**: capability specs say how your system behaves, and each piece of work is a change to them, with a proposal, spec changes, a design when needed, and tasks. Nothing waits for an approval.
- **Full SDLC**: your team's chain from business idea down, through epics, user stories and tasks, with approvals and gates.

Start Spec-driven and move to Full SDLC when your team needs approvals and gates; the move keeps your tests, linked code and history.

## Install

You need Node.js 20 or later, and git.

**Claude Code:** run these in Claude Code.

```
/plugin marketplace add BuildKeel/buildkeel
/plugin install bk@buildkeel
```

**Antigravity:** run this in a terminal, then quit Antigravity and open it again.

```sh
npx buildkeel install --antigravity
```

**Pi:** run this in a terminal, then start Pi in your project.

```sh
pi install npm:buildkeel
```

**Codex:** run these in a terminal, then start Codex and trust BuildKeel's hooks in `/hooks`.

```sh
codex plugin marketplace add BuildKeel/buildkeel
codex plugin add bk@buildkeel
```

**Cursor:** run this in a terminal, then quit Cursor and open it again.

```sh
npx buildkeel install --cursor
```

For installing in one project only, updating and removing, see [Install](docs/install.md).

## What it does

- **Gives the agent the full "why".** Start a change, or a task, and the agent receives what it is for, the requirements and scenarios or acceptance criteria it must meet, the tests that apply, and the code already written for it.
- **Turns a conversation into a plan, with you.** Talk ideas through as usual; when you are ready, the agent proposes a change (Spec-driven) or the epics, stories, test plans and tasks your process needs (Full SDLC), in your templates, and drafts them step by step or all at once, as you choose. It invents nothing: each gap is yours to decide.
- **Builds what is ready.** After one confirmation, the agent works through the tasks, testing each, and stops when a test fails or a requirement is unclear.
- **Reviews before it finishes.** Finishing a change checks its code against its requirements, scenarios and design, reports what is missing, and gives each capability spec it touched its next version. In Full SDLC, work is not done until its tests pass.
- **Builds the audit trail for you.** Every commit is linked to its unit of work, and finishing records what was built, against which versions, verified by which tests.
- **Catches untested requirements.** Tests carry the IDs of the scenarios or test cases they check, so a requirement with no test is reported.
- **Shows what a change affects.** Change a requirement and see which tests, work and code are now in question.
- **Keeps work in order, when you want it.** In Full SDLC, the agent does not start on a story that is not approved, or one whose requirements changed after it was planned.
- **Leaves the conversation free.** BuildKeel steps in when you run one of its commands, or when the agent is about to change code. Until then the agent is a thinking partner: it lays out options, trade-offs and pitfalls before asking, and gives its sources.
- **Fits how your team works.** Setup asks about your process one topic at a time: your stages, the kinds of work at each, such as features and enhancements beside user stories, your ID numbering, the documents each needs and how strict each check is. Nothing is assumed: every template your process needs is drafted or brought in, and agreed, before anything is written.
- **Works on code you already have.** Existing code is described as work touches it, or all at once when you choose, from the code and your existing tickets and pages, confirmed by people.

## How it works

Your specs live as structured files in git, next to your code. In a Spec-driven tree:

```
Capability specs ← Changes (proposal, spec changes, design, tasks) → Tests → Code
```

In a Full SDLC tree:

```
Business Idea → Epic → User Story → Task → Test cases → Code
```

One spec tree can serve many code repositories, or sit in a folder of a single repository.

The plugin needs no server and no account. It works with git and your coding agent, Claude Code, Codex, Pi, Cursor or Antigravity, and nothing leaves your repositories.

## Commands

Commands are shown in Claude Code's form. In Codex, type `$bk:` in place of `/bk:`: `$bk:init`, `$bk:build` and so on. In Antigravity, Pi and Cursor, use a hyphen instead of a colon: `/bk-init`, `/bk-build` and so on.

| Command | What it does |
|---|---|
| `/bk:init` | Set up a spec tree, Spec-driven or Full SDLC, or point this repository at an existing one |
| `/bk:capture` | Turn what you discussed into a change, or the artifacts your process needs, agreed step by step or all at once |
| `/bk:new` | Draft a change or an artifact, break a parent down, or record a defect |
| `/bk:onboard` | Document code from before BuildKeel, area by area |
| `/bk:approve` | Full SDLC: validate and approve an artifact, or a whole plan in one review |
| `/bk:build` | Start a change or a unit of work and build it: all of it, the next task only, or set up to work together; a small change described in words becomes an ad-hoc unit |
| `/bk:done` | Review and archive a change, or check the tests and record what was built; close a defect that turns out not to be one |
| `/bk:review` | Review the work on a unit or change with fresh reviewers: its spec by ID, its code quality, and tests that try to break it |
| `/bk:pause` | Pause where you are, to pick it up in a new session or on another machine: the work on a unit or change, or an exploration kept as a thread |
| `/bk:resume` | Resume paused work, by its ID, or pick from what is paused, the most recent first |
| `/bk:status` | Show the tree, work in progress, coverage gaps, what is not pushed and what to do next |
| `/bk:settings` | Show how the repository is set up: the mode, the process and its gates or the numbering, every feature switch, and the templates |
| `/bk:models` | Choose the model and effort for each of BuildKeel's agents, from the models you can use |
| `/bk:impact` | Show what a change affects and resolve it |
| `/bk:stats` | Show your own usage, kept on your machine |
| `/bk:migrate` | Move a Spec-driven tree to Full SDLC, or upgrade a spec tree to a newer format |

## Documentation

Start with [Your first change](docs/getting-started.md), and see [Choose a mode](docs/modes.md) for the two modes. Every question setup asks is explained in [Spec-driven mode in depth](docs/how-spec-driven-works.md) and [Full SDLC mode in depth](docs/how-full-sdlc-works.md). On a codebase that already exists, see [Start on existing code](docs/onboarding.md). For every feature, see [Features](docs/what-buildkeel-does.md), and for every setting you can switch, [Feature switches](docs/settings.md). Every guide is listed in the [documentation index](docs/README.md). The website is [buildkeel.ai](https://buildkeel.ai).

## License

BuildKeel is free to use, in any organization and for any project. See [LICENSE](LICENSE). The open source components it includes are listed, with their licenses, in each package's `THIRD-PARTY-NOTICES`.

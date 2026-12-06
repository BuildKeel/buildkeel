# Install

BuildKeel works in the coding agent you already use: Claude Code, Codex, Pi, Cursor or Antigravity, the same way in each. This page says what you need and what installing does; each agent's own page installs BuildKeel there, checks that it works, and shows how to update or remove it. Install it one way, then set up your repository with [Your first change](getting-started.md).

## Before you start

You need three things on your machine.

- **Claude Code, Codex, Pi, Cursor or Antigravity.** In Cursor, the editor and its CLI (`agent`) both work.
- **Node.js 20 or later.** It comes with `npx`, which the Cursor and Antigravity installs use. Pi itself needs Node.js 22.19 or later. Check with `node --version`. If it is missing or older, install it from [nodejs.org](https://nodejs.org) or with your version manager (for example `nvm install 20`). BuildKeel tells you if it cannot find a suitable Node.js.
- **git.**

## Choose your coding agent

- [Claude Code](install-claude-code.md): from BuildKeel's marketplace, inside Claude Code or from a terminal; for you, for everyone working in a repository, or for you in one repository.
- [Codex](install-codex.md): from BuildKeel's marketplace, in a terminal; then trust BuildKeel's hooks in `/hooks`.
- [Pi](install-pi.md): `pi install npm:buildkeel`, for you or for one project.
- [Cursor](install-cursor.md): `npx buildkeel install --cursor`, for you, in the editor and the CLI.
- [Antigravity](install-antigravity.md): `npx buildkeel install --antigravity`, for every project or one, or from a download without npm.

A team can mix them: one spec tree serves everyone, whichever coding agent each person uses.

## Installing is not setting up

Installing makes BuildKeel's commands available on your machine. Each repository is then set up once with `/bk:init`, which writes its `.buildkeel.yaml` and points it at a spec tree; the people working in it commit that, and nobody runs `/bk:init` there again.

**A teammate, after cloning a repository that is set up,** installs BuildKeel for their own coding agent (Claude Code offers it on its own when it was installed for everyone working in the repository) and, when the spec tree has a repository of its own, clones that too. Nothing else: the repository is set up already.

## What stays behind

Removing BuildKeel removes the plugin. It leaves your work as it is:

- the spec tree, and `.buildkeel.yaml` in each repository: your work, committed with your code;
- `.buildkeel/` in each repository: BuildKeel's local state, never committed, which you can delete;
- `~/.buildkeel/`: your own settings, usage record and claims on this machine, the list of your models on each host, and in Pi, its agents' sessions, which you can delete. For a folder BuildKeel is not set up in yet, a small file in `~/.buildkeel/sessions/` notes your session's model name and effort, so setup can show the defaults as they work out; it is removed after 7 days;
- `.git/buildkeel.yaml` and `.git/buildkeel/` in each clone where BuildKeel is kept out of the repository: its pointer and local state, inside git's own folder, never committed;
- the hook that stamps your own commits, in each repository where it was installed: turn stamping off before removing BuildKeel (ask Claude), or delete `.git/hooks/commit-msg` if BuildKeel wrote it.

To undo setting up a repository as well:

- **Kept out of the repository:** delete `.git/buildkeel.yaml` and `.git/buildkeel/` in each clone. Nothing was committed, so there is nothing else to undo.
- **Set up in the repository, for the team:** delete `.buildkeel.yaml`, `.buildkeel/` and the `.buildkeel/` line in `.gitignore`, then commit.

## Hearing about new versions

Once a day, BuildKeel asks the npm registry for its latest version number. When there is a newer one, the next session start says so once, with the command to update. It sends nothing about you or your work; to turn it off, see [Personal settings](settings.md#personal-settings).

> **After an update.** If BuildKeel says your spec tree uses an older format, run `/bk:migrate`. It upgrades the tree in one commit, and work in progress carries on. See [Move to Full SDLC, or upgrade a tree](migration.md).

**More:** [Your first change](getting-started.md), [Troubleshooting](troubleshooting.md).

Commands are shown in Claude Code's form. In Codex, type `$bk:` in place of `/bk:`: `$bk:status`. In Antigravity, Pi and Cursor, use a hyphen: `/bk-status`.

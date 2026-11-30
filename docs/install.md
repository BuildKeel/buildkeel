# Install

This page installs BuildKeel in Claude Code, Antigravity, Pi, Codex or Cursor, checks that it works, and shows how to update or remove it. Install it one way, then set up your repository with [Your first change](getting-started.md).

## Before you start

You need three things on your machine.

- **Claude Code, Antigravity, Pi, Codex or Cursor.** In Cursor, the editor and its CLI (`agent`) both work.
- **Node.js 20 or later.** It comes with `npx`, which the Antigravity and Cursor installs use. Pi itself needs Node.js 22.19 or later. Check with `node --version`. If it is missing or older, install it from [nodejs.org](https://nodejs.org) or with your version manager (for example `nvm install 20`). BuildKeel tells you if it cannot find a suitable Node.js.
- **git.**

## 1. Install in Claude Code

You install BuildKeel from its marketplace, the public repository each version of BuildKeel is published to.

1. Open Claude Code.
2. Add BuildKeel's marketplace:

   ```
   /plugin marketplace add BuildKeel/buildkeel
   ```

3. Install BuildKeel from it:

   ```
   /plugin install bk@buildkeel
   ```

4. Choose where to install it when Claude Code asks:
   - **For you**, in every project on this machine.
   - **For everyone working in this repository.** Claude Code records it in the repository's `.claude/settings.json`. Commit that file so the people working in the repository get BuildKeel too.
   - **For you, in this repository only.**
5. If Claude Code says to run `/reload-plugins`, run it, or start a new session.

From a terminal instead, with `--scope user` (for you), `project` (for everyone working in the repository) or `local` (for you, in this repository only):

```sh
claude plugin marketplace add BuildKeel/buildkeel
claude plugin install bk@buildkeel --scope user
```

**Installing is not setting up.** Installing makes BuildKeel's commands available on your machine. Each repository is then set up once with `/bk:init`, which writes its `.buildkeel.yaml` and points it at a spec tree; the people working in it commit that, and nobody runs `/bk:init` there again.

**A teammate, after cloning a repository that is set up,** installs BuildKeel for their own host (Claude Code offers it on its own when it was installed for everyone working in the repository) and, when the spec tree has a repository of its own, clones that too. Nothing else: the repository is set up already.

## 2. Install in Antigravity

This installs BuildKeel for every project you open in Antigravity.

1. In a terminal, run:

   ```sh
   npx buildkeel install --antigravity
   ```

   This puts BuildKeel in `~/.gemini/config/plugins/buildkeel/`.
2. Quit Antigravity if it is running.
3. Open Antigravity again with your project.
4. Start a new conversation.

Antigravity starts BuildKeel's server once and keeps it running until you quit, for all its windows. Reloading a window is not enough.

> **Install it one way, not both.** An install for every project and an install for one project both bring a server named `buildkeel`, and Antigravity runs only one of them.

## 3. Install in Pi

This installs BuildKeel for you, in every project you open in Pi.

1. In a terminal, run:

   ```sh
   pi install npm:buildkeel
   ```

   Pi installs the `buildkeel` package from npm and loads its extension, commands and instructions.
2. Start Pi in your project, or start a new session.

BuildKeel registers its own server with Pi: nothing is written to your `mcp.json` or to the repository. If you have added a server named `buildkeel` to your own `mcp.json`, Pi uses yours instead, and `/bk-settings` says so.

## 4. Install in Codex

You install BuildKeel from its marketplace, the same public repository as for Claude Code.

1. In a terminal, run:

   ```sh
   codex plugin marketplace add BuildKeel/buildkeel
   codex plugin add bk@buildkeel
   ```

2. Start Codex in your project.
3. Run `/hooks` and trust BuildKeel's hooks. Codex runs a plugin's hooks only once you trust them, and asks again after every BuildKeel update. Until then, edits are not checked and no context is loaded: BuildKeel's first answer in a session says so.

BuildKeel's tools run without an approval prompt each time.

When you run `$bk:init`, BuildKeel writes its agents into the project's `.codex/agents/`, with your models, left out of git through `.git/info/exclude`. A teammate who clones a project set up elsewhere gets them at their first BuildKeel command. Codex keeps `.git` read-only in its sandbox, so each commit BuildKeel's build makes would need your approval: `$bk:init` ends with the line to add to your Codex settings (`~/.codex/config.toml`) so git can write in the project. BuildKeel never changes Codex's settings itself.

## 5. Install in Cursor

This installs BuildKeel for you, in every project you open in Cursor, in the editor and the CLI.

1. In a terminal, run:

   ```sh
   npx buildkeel install --cursor
   ```

   This puts BuildKeel in `~/.cursor/plugins/local/bk/`, and adds BuildKeel's tools to the allow list in your Cursor settings (`~/.cursor/cli-config.json`), beside what you allow there, so they run without asking.
2. Quit Cursor if it is running and open it again, or start a new CLI session.
3. In each project, run `/bk-init` once, or, where BuildKeel is set up already, `/bk-status`. BuildKeel writes its commands into the project's `.cursor/commands/` and its rule into `.cursor/rules/`, left out of git through `.git/info/exclude`. The `/bk-` commands are listed from the next chat.

BuildKeel writes no permission file into the project: Cursor uses a project's `.cursor/cli.json` in place of your own allow list, so the commands you allowed would be asked for again. Where a project has that file already, `/bk-init` adds BuildKeel's entry to it, or, when the file is committed, gives you the line to add.

> **BuildKeel in Claude Code too?** Cursor loads your Claude Code plugins as well. BuildKeel's Claude Code build then steps aside in Cursor: its hooks do nothing, and its tools say to use the `/bk-` commands. Without the Cursor build, they say to install it.

## 6. Install for one project only

In Claude Code, choose **For everyone working in this repository** or **For you, in this repository only** in [step 4 of the Claude Code install](#1-install-in-claude-code). In Pi, add `-l`: `pi install -l npm:buildkeel` writes it to the project's `.pi/settings.json`, and Pi loads it only once you trust the project (Pi asks the first time you start it there; an install for you needs no trust). Codex and Cursor install BuildKeel for you, in every project. In Antigravity, you install into the project's folder.

1. In a terminal, run:

   ```sh
   npx buildkeel install --antigravity --workspace /path/to/your/project
   ```

   This puts BuildKeel in `.agents/plugins/buildkeel/` inside that project. It also adds that folder to the repository's local ignore file (`.git/info/exclude`), so the folder is never committed and never shows as a change.
2. Quit Antigravity if it is running, open it again with your project, and start a new conversation.

## 7. Install without npm

Each release on [BuildKeel's releases page](https://github.com/BuildKeel/buildkeel/releases) carries the Antigravity package as an archive, `buildkeel-antigravity-<version>.zip`.

1. Download the archive.
2. Unzip it.
3. In the folder it makes, run this to install for every project:

   ```sh
   node install.mjs
   ```

   Or run `node install.mjs --workspace /path/to/your/project` to install for one project.
4. Quit and reopen Antigravity, then start a new conversation.

To update, do the same with a newer release's archive. To remove it, run `node install.mjs --remove`, with `--workspace /path/to/your/project` for a project install.

## 8. Check that it works

Run two checks in a new session or conversation.

### In Claude Code

1. Run `/mcp`. The `buildkeel` server is listed as connected.
2. Run `/bk:status`. In a project that is not set up yet, it tells you how to set one up. In a project that is, it shows your spec tree.

BuildKeel's commands are all named `/bk:<command>`. In the command menu they are listed by their short name, such as `status`, with descriptions starting with "BuildKeel:", so type `buildkeel` to see them all. Claude Code has its own `/status`; BuildKeel's is `/bk:status`.

In the command menu, press **Tab** to put a command in the prompt and type its input, such as `/bk:approve US-001`, then press Enter. Pressing **Enter** in the menu runs the command at once; a command that takes input then asks what you want.

### In Antigravity

1. Open a new conversation in the agent panel.
2. Run `/bk-status`. In a project that is not set up yet, it tells you how to set one up. In a project that is, it shows your spec tree.
3. Ask "Which BuildKeel tools do you have?". The agent lists thirteen, from `get_context` to `review`.

BuildKeel's server comes with the plugin, so it is not shown under **Additional options (…) > MCP Servers**, which lists the servers you added yourself.

BuildKeel's commands are all named `/bk-<command>`, such as `/bk-init` and `/bk-build`. Type `/bk` in the agent panel to see them all. A command that takes input, such as `/bk-approve`, asks what you want when you run it on its own. You can also type the input after it, such as `/bk-approve US-001`.

### In Pi

1. Run `/mcp`. The `buildkeel` server is listed as connected, with its tools declared directly.
2. Run `/bk-status`. In a project that is not set up yet, it tells you how to set one up. In a project that is, it shows your spec tree.

BuildKeel's commands are all named `/bk-<command>`, with descriptions starting with "BuildKeel:". Type `/bk` to see them all, and type the input after a command, such as `/bk-approve US-001`.

### In Codex

1. Run `/hooks`. BuildKeel's hooks are listed as trusted.
2. Run `$bk:status`. In a project that is not set up yet, it tells you how to set one up. In a project that is, it shows your spec tree.

BuildKeel's commands are the plugin's skills, named `$bk:<command>`, such as `$bk:init` and `$bk:build`. Type `$bk` to see them all, and type the input after a command, such as `$bk:approve US-001`.

### In Cursor

1. Open a new chat in the project.
2. Run `/bk-status`. In a project that is not set up yet, it tells you how to set one up. In a project that is, it shows your spec tree.

BuildKeel's commands are all named `/bk-<command>`. Type `/bk` to see them all, and type the input after a command, such as `/bk-approve US-001`. Cursor names BuildKeel's server `plugin-bk-buildkeel` in its MCP settings.

## 9. Update or remove it

Update BuildKeel the way you installed it.

### In Claude Code

Claude Code updates BuildKeel on its own only if you turn that on.

1. To turn on updates, run `/plugin`, open **Marketplaces**, select `buildkeel` and turn on auto-update.
2. To update by hand, run these in a terminal, then start a new session:

   ```sh
   claude plugin marketplace update buildkeel
   claude plugin update bk@buildkeel
   ```

3. To remove BuildKeel, run `claude plugin uninstall bk@buildkeel`. Add `--scope project` or `--scope local` if you installed it for a repository.
4. To remove its marketplace as well, run `claude plugin marketplace remove buildkeel`.

### In Antigravity

1. To update BuildKeel to the newest version, run this, then quit and reopen Antigravity:

   ```sh
   npx buildkeel@latest update --antigravity
   ```

   `@latest` makes npx fetch the newest version rather than run one it has kept from before. For a project install, add `--workspace /path/to/your/project`.
2. To remove BuildKeel, run `npx buildkeel remove --antigravity`, with `--workspace /path/to/your/project` for a project install. For a project install, it also takes its line out of `.git/info/exclude`, leaving the rest of the file as it was.

### In Pi

1. To update BuildKeel to the newest version, run this, then start a new session:

   ```sh
   pi update npm:buildkeel
   ```

   For a project install, run it in the project. An install pinned to a version, such as `npm:buildkeel@0.7.1`, stays on that version: install it again without the version to follow updates.
2. To remove BuildKeel, run `pi remove npm:buildkeel`, with `-l` for a project install.

### In Codex

1. To update BuildKeel to the newest version, run this, then start a new session and trust BuildKeel's hooks again in `/hooks`:

   ```sh
   codex plugin marketplace upgrade buildkeel
   ```

   Codex also brings its marketplaces up to date on its own when a session starts.
2. To remove BuildKeel, run `npx buildkeel remove --codex` in each project, which removes BuildKeel's agents from `.codex/agents/` and their line in `.git/info/exclude`, leaving your own agents as they are. Then run:

   ```sh
   codex plugin remove bk@buildkeel
   codex plugin marketplace remove buildkeel
   ```

### In Cursor

1. To update BuildKeel to the newest version, run this, then quit Cursor and open it again, or start a new CLI session:

   ```sh
   npx buildkeel@latest update --cursor
   ```

   The commands and rule in each project are brought up to date at the first BuildKeel command there.
2. To remove BuildKeel, run `npx buildkeel remove --cursor` in a project, or with `--workspace /path/to/your/project`. It removes the plugin, BuildKeel's entry in your Cursor settings, and BuildKeel's commands, rule and lines in `.git/info/exclude` in that project, leaving the rest as it was. In each other project, run `npx buildkeel remove --cursor --workspace /path/to/that/project` too, to take BuildKeel's files out of it.

### What stays behind

Removing BuildKeel removes the plugin. It leaves your work as it is:

- the spec tree, and `.buildkeel.yaml` in each repository: your work, committed with your code;
- `.buildkeel/` in each repository: BuildKeel's local state, never committed, which you can delete;
- `~/.buildkeel/`: your own settings, usage record and claims on this machine, and in Pi, its agents' sessions and the list of your models, which you can delete;
- `.git/buildkeel.yaml` and `.git/buildkeel/` in each clone where BuildKeel is kept out of the repository: its pointer and local state, inside git's own folder, never committed;
- the hook that stamps your own commits, in each repository where it was installed: turn stamping off before removing BuildKeel (ask Claude), or delete `.git/hooks/commit-msg` if BuildKeel wrote it.

To undo setting up a repository as well:

- **Kept out of the repository:** delete `.git/buildkeel.yaml` and `.git/buildkeel/` in each clone. Nothing was committed, so there is nothing else to undo.
- **Set up in the repository, for the team:** delete `.buildkeel.yaml`, `.buildkeel/` and the `.buildkeel/` line in `.gitignore`, then commit.

### Hearing about new versions

Once a day, BuildKeel asks the npm registry for its latest version number. When there is a newer one, the next session start says so once, with the command to update. It sends nothing about you or your work; to turn it off, see [Personal settings](settings.md#personal-settings).

> **After an update.** If BuildKeel says your spec tree uses an older format, run `/bk:migrate`. It upgrades the tree in one commit, and work in progress carries on. See [Move to Full SDLC, or upgrade a tree](migration.md).

## Details

What BuildKeel adds to your sessions, and what to do when something goes wrong.

### What it adds to a Claude Code session

- **Commands** starting with `/bk:`.
- **A local server**, started by Claude Code for the session and stopped with it. Claude reads and changes your spec tree through it. Nothing about you or your work is sent anywhere; once a day it asks the npm registry for BuildKeel's latest version number.
- **Hooks** that run when a session starts, when you send a message and when Claude edits a file. They read small files in `.buildkeel/` in your project and never use the network.

### What it adds to an Antigravity conversation

- **Commands** starting with `/bk-`.
- **A rule** that is always on. It tells the agent how to work in a project set up with BuildKeel: change the spec tree only through BuildKeel, add a `BuildKeel-Unit` line to every commit, and put test case IDs in test names.
- **A local server**, started by Antigravity and stopped with it. The agent reads and changes your spec tree through it. Nothing about you or your work is sent anywhere; once a day it asks the npm registry for BuildKeel's latest version number.
- **Hooks** that run before each step of the agent and when it edits a file. They read small files in `.buildkeel/` in your project and never use the network. Antigravity has every hook that checks an edit approve or refuse it. So BuildKeel refuses edits to approved records, approves other edits inside the folders open in Antigravity and the agent's own working files, and leaves edits anywhere else for Antigravity to ask you about.

### What it adds to a Pi session

- **Commands** starting with `/bk-`, from the package's command files.
- **The instructions** as a skill, which the agent reads when the work calls for it, and a short section in the system prompt saying where BuildKeel's command files are.
- **A local server**, registered by BuildKeel's extension and started by Pi. The agent reads and changes your spec tree through it. Nothing about you or your work is sent anywhere; once a day it asks the npm registry for BuildKeel's latest version number.
- **Hooks** in Pi's own process, at session start, after compaction, when you send a message, and before and after an edit or a shell command. A held edit is stopped with BuildKeel's reason; anything else BuildKeel has to say is added to the tool's result.
- **Two tools Pi does not have:** `bk_ask`, which asks you a question with choices (Enter takes the first; "Other…" lets you answer in your own words), and `bk_agent`, which starts BuildKeel's agents as separate Pi runs with only their role's tools and their own session files, kept in `~/.buildkeel/pi-agents/`.

### What it adds to a Codex session

- **Commands** starting with `$bk:`, which are the plugin's skills.
- **The instructions** as a skill, which the agent reads when the work calls for it.
- **A local server**, started by Codex. The agent reads and changes your spec tree through it. Nothing about you or your work is sent anywhere; once a day it asks the npm registry for BuildKeel's latest version number.
- **Hooks**, once you trust them, at session start, after compaction, when you send a message, before and after an edit and around a shell command. A held edit is stopped with BuildKeel's reason.
- **BuildKeel's agents**, in `.codex/agents/` in each project, which Codex starts as its own agents. Break-it runs in a worktree of its own, as a separate Codex run.

### What it adds to a Cursor session

- **Commands** starting with `/bk-`, and **a rule** that is always on, both in each project's `.cursor/` folder, left out of git.
- **A local server**, started by Cursor. The agent reads and changes your spec tree through it. Nothing about you or your work is sent anywhere; once a day it asks the npm registry for BuildKeel's latest version number.
- **Hooks** at session start, before and after an edit, and after each tool. A held edit is stopped with BuildKeel's reason; anything else BuildKeel has to say is added after the next tool.
- **BuildKeel's agents**, started as separate Cursor CLI runs with their own settings in `~/.buildkeel/cursor-agents/`. BuildKeel limits each to its role: a reviewer cannot edit, and runs only commands that read.

### If something goes wrong in Claude Code

- **"BuildKeel needs Node.js 20 or later"**: install Node.js as in [Before you start](#before-you-start), and start a new session.
- **The `buildkeel` server is not connected in `/mcp`**: check that `node --version` works in the terminal you start Claude Code from, then start a new session.

### If something goes wrong in Antigravity

- **"BuildKeel needs Node.js 20 or later"**: install Node.js as in [Before you start](#before-you-start), run the install command again, and quit and reopen Antigravity.
- **The first conversation after opening Antigravity says BuildKeel's tools are not available**: Antigravity starts BuildKeel's server when that conversation starts, and the conversation can begin before the server is ready. Start a new conversation. BuildKeel's tools are there from then on.
- **`/bk-status` is not listed, or the agent has no BuildKeel tools in a new conversation either**: check that `node --version` works in a terminal, run the install command again, and quit and reopen Antigravity.
- **BuildKeel works in the wrong project**: the agent passes the project's folder to every BuildKeel tool. If it did not, ask it to call the tool again with `workspace` set to your project's folder.
- **"… exists and is not a BuildKeel plugin; nothing was installed"**: another plugin already uses the folder `buildkeel` there. BuildKeel leaves it alone.

### If something goes wrong in Pi

- **`/bk-status` is not listed**: run `pi list` to check `npm:buildkeel` is installed. For a project install, check that you trusted the project (`/trust`).
- **The agent has no BuildKeel tools**: run `/mcp`. If the `buildkeel` server failed, check that `node --version` works in the terminal you start Pi from, then run `/reload`.
- **An agent does not start**: the model given for its role may not be one your keys or subscriptions cover. Run `/bk-models` to choose another, or ask your team if the role is set for everyone.

### If something goes wrong in Codex

- **BuildKeel says its hooks are not running**: run `/hooks` and trust BuildKeel's hooks. Codex asks again after every update.
- **The agent has no BuildKeel tools**: run `codex plugin list` to check `bk@buildkeel` is installed, check that `node --version` works in the terminal you start Codex from, then start a new session.
- **A commit asks for your approval each time**: add the project's `.git` folder to `writable_roots` under `[sandbox_workspace_write]` in `~/.codex/config.toml`, as `$bk:init` showed, and start Codex again.

### If something goes wrong in Cursor

- **`/bk-status` is not listed**: the commands are written into the project at `/bk-init`, or at the first BuildKeel command where the project is set up already, and are listed from the next chat.
- **The agent has no BuildKeel tools**: check that BuildKeel is installed (`npx buildkeel install --cursor`) and turned on in Cursor's settings under MCP, as `plugin-bk-buildkeel`, then start a new chat.
- **Cursor asks before each BuildKeel tool, or asks again for commands you allowed**: the project may have its own `.cursor/cli.json`, which Cursor uses in place of your own allow list. Run `/bk-init` to add BuildKeel's entry to it, or add your own entries there too.
- **The tools say to use BuildKeel's Cursor build**: they are the Claude Code build's, which Cursor loaded from Claude Code. Install the Cursor build with `npx buildkeel install --cursor`.
- **An agent does not start**: the model given for its role may not be in your Cursor plan. Run `/bk-models` to choose another, or ask your team if the role is set for everyone.

**More:** [Your first change](getting-started.md), [Troubleshooting](troubleshooting.md).

Commands are shown in Claude Code's form. In Codex, type `$bk:` in place of `/bk:`: `$bk:status`. In Antigravity, Pi and Cursor, use a hyphen: `/bk-status`.

# Install in Claude Code

This page installs BuildKeel in Claude Code, checks that it works, and shows how to update or remove it. You need Node.js 20 or later, and git (see [Before you start](install.md#before-you-start)).

## Install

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

To install for one project only, choose **For everyone working in this repository** or **For you, in this repository only** in step 4, or use `--scope project` or `--scope local` from a terminal.

Then set up your repository with `/bk:init`: see [Your first change](getting-started.md).

## Check that it works

1. Run `/mcp`. The `buildkeel` server is listed as connected.
2. Run `/bk:status`. In a project that is not set up yet, it tells you how to set one up. In a project that is, it shows your spec tree.

BuildKeel's commands are all named `/bk:<command>`. In the command menu they are listed by their short name, such as `status`, with descriptions starting with "BuildKeel:", so type `buildkeel` to see them all. Claude Code has its own `/status`; BuildKeel's is `/bk:status`.

In the command menu, press **Tab** to put a command in the prompt and type its input, such as `/bk:approve US-001`, then press Enter. Pressing **Enter** in the menu runs the command at once; a command that takes input then asks what you want.

## Update or remove it

Claude Code updates BuildKeel on its own only if you turn that on.

1. To turn on updates, run `/plugin`, open **Marketplaces**, select `buildkeel` and turn on auto-update.
2. To update by hand, run these in a terminal, then start a new session:

   ```sh
   claude plugin marketplace update buildkeel
   claude plugin update bk@buildkeel
   ```

3. To remove BuildKeel, run `claude plugin uninstall bk@buildkeel`. Add `--scope project` or `--scope local` if you installed it for a repository.
4. To remove its marketplace as well, run `claude plugin marketplace remove buildkeel`.

## What it adds to a Claude Code session

- **Commands** starting with `/bk:`.
- **A local server**, started by Claude Code for the session and stopped with it. Claude reads and changes your spec tree through it. Nothing about you or your work is sent anywhere; once a day it asks the npm registry for BuildKeel's latest version number.
- **Hooks** that run when a session starts, when you send a message and when Claude edits a file. They read small files in `.buildkeel/` in your project and never use the network.

## If something goes wrong

- **"BuildKeel needs Node.js 20 or later"**: install Node.js as in [Before you start](install.md#before-you-start), and start a new session.
- **The `buildkeel` server is not connected in `/mcp`**: check that `node --version` works in the terminal you start Claude Code from, then start a new session.

**More:** [Install](install.md), [Your first change](getting-started.md), [Troubleshooting](troubleshooting.md).

Commands are shown in Claude Code's form. In Codex, type `$bk:` in place of `/bk:`: `$bk:status`. In Antigravity, Pi and Cursor, use a hyphen: `/bk-status`.

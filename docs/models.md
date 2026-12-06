# Models and effort per role

Each agent BuildKeel starts plays one of ten roles. By default every agent runs on your session's own model, on every host, and only the effort differs by the kind of work: the implementer and the checks run at your session's effort, the two final reviewers one level above it, and Principal handoff's round one level further up. You can choose your own model and effort for each role with `/bk:models`; a role your team sets in the spec tree is fixed for everyone. This page shows both, how tiers work, and what Codex, Pi, Cursor and Antigravity do with them.

## Before you start

You need BuildKeel installed. `/bk:init` asks about models as its second step, and `/bk:models` changes your choice at any time in a repository that is set up. There are two places a role's model can be set:

- **By you,** with `/bk:models`, in your own `~/.buildkeel/settings.yaml`, for each host you use. It is never committed.
- **By the team,** in the `process` section of the spec tree's `buildkeel.yaml`, in either mode, committed with the tree. A role the team sets is fixed for everyone: your own choice for it is ignored. See [Change your configuration](configuration.md#4-turn-a-feature-switch-on-or-off).

Where neither is set, the defaults apply.

## The defaults

Two tiers are ready to use, and they are the same on every host:

| Tier | Model | Effort | Who runs on it by default |
|---|---|---|---|
| `standard` | your session's | your session's, never below medium | the implementer and every check |
| `principal` | your session's | one level above your session's, never below high | the two final reviewers, and Principal handoff's round |

Principal handoff's round runs one level further up than its tier gives: two levels above your session's effort, never below xhigh.

So in a session on medium effort, the implementer and the checks run at medium, the final reviewers at high, and a handoff round at xhigh, all on the model you are talking to. The effort is worked out each time an agent is started, so it follows a change of effort in the middle of a session.

What BuildKeel can do depends on what your session's model takes:

| What BuildKeel finds | `standard` | `principal` | The handoff round |
|---|---|---|---|
| The model takes no effort, or its effort cannot be set for an agent (fixed by your plan, or part of the model's name) | your session's model, as it is | the same | the same |
| An effort can be set, and your session's effort is known | your session's, at least medium | one level above, at least high | two levels above, at least xhigh |
| An effort can be set, and your session's effort is not known | none set, so your session's own | high | xhigh |

A level worked out is never higher than the highest your session's model takes: a session already there runs its agents there. Antigravity has no effort for agents, so every role runs on the conversation's model there.

## 1. Choose your own models

1. Run `/bk:models`. It lists the models you can use on this host: Fable, Opus, Sonnet and Haiku in Claude Code; the conversation's model, `pro` or `flash` in Antigravity; in Pi, the models your keys and subscriptions give you; in Codex and Cursor, the models your sign-in or plan gives you, as the host lists them.
2. Answer for each group: the implementer, the reviewers after each task, the final reviewers, the planning agents, the note checker, and Principal handoff's round. The current choice comes first, then "Same as the previous group", so pressing Enter keeps going; "Each one separately" asks a group's agents one by one. Roles your team set are shown, not asked.
3. Answer the effort for each group the same way (Antigravity takes none).
4. Agree to the table it shows. It is saved to your own `~/.buildkeel/settings.yaml`:

   ```yaml
   agents:
     pi:
       spec-reviewer: { model: anthropic/claude-haiku-5-5, effort: low }
       quality-reviewer: { model: anthropic/claude-haiku-5-5, effort: low }
   ```

Any model and effort is accepted and saved as you chose it. When an effort you chose works out below what BuildKeel suggests, which is high for the final reviewers and Principal handoff's round and medium for every other role, the table carries one line under it, such as "BuildKeel suggests at least high effort for the final reviewers." `/bk:settings` gives the same line for roles your team set.

`/bk:init` asks the same thing as its second step, on every host: it shows the defaults as they work out in your session, then offers **Keep the defaults** first and **Choose models now**. It asks once per person on each host: when you have answered it there before, in any repository, it shows your choices in one line and goes on. A teammate who clones a repository that is already set up is not asked, and gets the team's settings and the defaults until they run `/bk:models`.

Choosing a different vendor for the reviewers than for the implementer gives you an independent check from a different model.

## 2. See how each role runs now

1. Run `/bk:settings`.
2. Read the "Agents" part. It shows each role as it runs on your host, and how Claude starts each agent. In Claude Code:

   ```text title="/bk:settings"
   Agents, as they run in Claude Code:
   - The implementer: the principal tier: the session's model at high effort (one level above the session's medium), set by the team.
   - The spec reviewer, after each task: the standard tier: the session's model at medium effort (the session's), the default.
   - The quality reviewer, after each task: the standard tier: the session's model at medium effort (the session's), the default.
   - The final spec reviewer, at finish: inherits the session's model and effort, set by the team.
   - The final quality reviewer, at finish: inherits the session's model and effort, set by the team.
   - Break-it: the standard tier: the session's model at medium effort (the session's), the default.
   - The readiness readers: the standard tier: the session's model at medium effort (the session's), the default.
   - Edge-case suggestions: the standard tier: the session's model at medium effort (the session's), the default.
   - The designers: the standard tier: the session's model at medium effort (the session's), the default.
   - The note checker: the standard tier: the session's model at medium effort (the session's), the default.
   - Principal handoff's round: the principal tier: the session's model at xhigh effort (two levels above the session's medium), set by the team.
   ```

   An example of a team that gave the implementer the principal tier and its final reviewers the session's model. Yours shows your own.

## 3. Give a role a tier, for the team

Spend more model where judgment matters, such as on the reviewers, by naming a tier for a role.

1. Open `buildkeel.yaml` at the root of the spec tree.
2. Under `process`, add `agents.roles`, naming a tier for each role you want to change:

   ```yaml
   process:
     agents:
       roles: { implementer: principal, spec-reviewer: standard, quality-reviewer: standard }
       handoff: { tier: principal, after: 2 }
   ```

3. Run `/bk:settings` again to check each role. A role that names a tier that does not exist is reported by validation, and runs on the session's model and effort.
4. Commit the change with the spec tree.

## 4. Change a tier or add your own

The two tiers ready to use, *standard* and *principal*, are described under [The defaults](#the-defaults).

1. Under `process`, add `agents.tiers`, with a model and an effort for each host. A model is a name the host takes, or `inherit`. An effort is `inherit`, a level, or a level relative to the session's, written `{ above: 0, least: medium }`: `above` is 0 for the session's own level or 1 for one level above it, and `least` is the lowest level it may work out to.

   ```yaml
   process:
     agents:
       tiers:
         careful: { claude-code: { model: opus, effort: max }, antigravity: { model: pro } }
       roles: { implementer: principal, final-spec-reviewer: careful }
       handoff: { tier: careful, after: 2 }
   ```

2. Name the tier for a role, or for Principal handoff.
3. Run `/bk:settings` to check, and commit the change.

The built-in tiers are written in the relative form, which you can use in a tier of your own:

```yaml
process:
  agents:
    tiers:
      thorough: { claude-code: { model: inherit, effort: { above: 1, least: xhigh } } }
```

A tier name is lower-case letters, digits and hyphens. In Claude Code, an effort's level is one of `low`, `medium`, `high`, `xhigh` and `max`; validation reports any other. Giving a built-in tier's name changes that tier: what you write is used as written, and what you leave out keeps its built-in value. A tier with a new name starts from `inherit`.

## 5. Set Principal handoff

Principal handoff is the tier for one more round of fixes when the fix rounds do not clear a review's finding (see [Reviews and the fix loop](reviews.md)).

1. Set `agents.handoff` under `process`: `tier` is the tier, and `after` the number of failed fix rounds before it, 1 or more.
2. To turn it off, set `tier: none`: the run then stops and asks you after the fix rounds.

By default it is the principal tier after 2 rounds. When the tier's effort is relative to the session's, as the principal tier's is, the round runs one level above what the tier gives, and never below xhigh. A tier with a fixed level or `inherit`, and your own choice for the round in `/bk:models`, are used as written.

## The ten roles

| Role | Setting key | What it does, and when | Default |
|---|---|---|---|
| The implementer | `implementer` | builds each task | `standard` |
| The spec reviewer | `spec-reviewer` | after each task | `standard` |
| The quality reviewer | `quality-reviewer` | after each task | `standard` |
| The final spec reviewer | `final-spec-reviewer` | at finish | `principal` |
| The final quality reviewer | `final-quality-reviewer` | at finish | `principal` |
| Break-it | `break-it` | writes tests that try to break the code, in `/bk:build`, `/bk:done` and `/bk:review` | `standard` |
| The readiness readers | `readiness-readers` | the readiness check | `standard` |
| Edge-case suggestions | `edge-cases` | when a test plan or scenarios are drafted | `standard` |
| The designers | `designers` | design options, in `/bk:capture` | `standard` |
| The note checker | `note-checker` | checks each drafted working note against its source, at checkpoints and pauses | `standard` |

`standard` and `principal` are the two tiers under [The defaults](#the-defaults); a role can also be given `inherit`, which is your session's model and effort as they are.

## In Antigravity

Antigravity sets an agent's model only in the agent's own definition, and that definition takes only the conversation's model, `pro` or `flash`: a Gemini model's name, such as `gemini-4-neon-high`, is refused. `pro` runs on Hydrogen at extra-high effort, and `flash` on Hydrogen at high effort. So BuildKeel ships three of each agent there, and the agent starts the one the role's tier names. By default every role runs on the conversation's model; `pro` and `flash` are there for you or your team to choose. Antigravity has no effort setting for agents, so an effort is ignored there, and a tier that names any other model runs on the conversation's model. `/bk:settings` says so:

```text title="/bk-settings"
Agents, as they run in Antigravity:
- The implementer: the principal tier: the conversation's model, set by the team.
- The spec reviewer, after each task: the standard tier: the conversation's model, the default.
```

## In Pi

Pi has no agents of its own, so BuildKeel brings a tool, `bk_agent`, that starts each of its agents as a separate Pi run, with only its role's tools. A tier's Pi entry names a model as `provider/model`, or `inherit`, and an effort as Pi's thinking level: `off`, `minimal`, `low`, `medium`, `high`, `xhigh` or `max`. By default the thinking level follows the session's, as on every host, among the levels the session's model takes. A tier can name a model of its own:

```yaml
process:
  agents:
    tiers:
      principal: { pi: { model: anthropic/claude-opus-5-5, effort: high } }
```

A model Pi does not have for you makes the agent's start fail with Pi's reason, and the step goes on as when agents cannot be started. `/bk-models` lists only the models Pi says you can use, and names any role your team fixed on a model you cannot.

## In Codex

BuildKeel's agents are Codex agents, which `/bk:init` writes into the project's `.codex/agents/`, one file per role and one for Principal handoff's round, with the model and effort of each. They are left out of git, since they carry your own models, and `/bk:models` writes them again. A role's file holds one effort, so when your session's effort changes, BuildKeel writes the files whose effort now works out differently, at its next tool call, and Codex reads a role's file again each time it starts the role. Break-it runs as a separate Codex run, in a worktree of its own.

A tier's Codex entry names a model Codex lists for you, or `inherit`, and an effort as Codex's reasoning effort: `low`, `medium`, `high`, `xhigh`, `max` or `ultra`. No agent is stepped up into `ultra`, which delegates work by itself: a session on `max` keeps its final reviewers on `max`, and only a session that is itself on `ultra` runs its agents there. A tier can name a model of its own:

```yaml
process:
  agents:
    tiers:
      standard: { codex: { model: gpt-6.1-terra, effort: low } }
```

At each session start, BuildKeel notes the models Codex lists for you, and `/bk:models` offers those.

## In Cursor

Cursor's own agents cannot use BuildKeel's tools when they only read, so BuildKeel starts each agent as a separate run of Cursor's CLI, with its role's model, and limits it to its role: a reviewer cannot edit, and runs only commands that read. A tier's Cursor entry names a model Cursor lists for you, or `inherit`, and an effort, which applies only to a model whose ID takes one, as Cursor's model list shows it; for any other model, the effort is ignored and `/bk-settings` says so. Cursor does not tell BuildKeel the session's effort, and on many plans a model's effort is fixed or part of its name, so by default every role runs on the session's model as it is; BuildKeel never starts an agent on a sibling model, such as `grok-4.7-xhigh` beside `grok-4.7-high`, to step up. You can choose the sibling yourself with `/bk-models`.

At each session start, BuildKeel notes the models Cursor lists for your plan, and `/bk-models` offers those. A model your plan does not include makes the agent's start fail with Cursor's reason, and the step goes on as when agents cannot be started.

When agents cannot be started at all, Claude does the work here, says so, and labels the result: see [Build](working-on-a-unit.md).

**More:** [Feature switches](settings.md), [Reviews and the fix loop](reviews.md), [Build](working-on-a-unit.md).

Commands are shown in Claude Code's form. In Codex, type `$bk:` in place of `/bk:`: `$bk:settings`. In Antigravity, Pi and Cursor, use a hyphen: `/bk-settings`.

// Checks for Node.js 20 or later, then runs a BuildKeel component in this same
// process. Started by bk-launch, so each start costs one Node process, not two.
// Usage: node bk-start.cjs <component entry> [args...]
// Kept to old syntax so an old Node can still read it and say what is needed.
"use strict";

var REQUIRED_MAJOR = 20;

var version = process.versions.node;
var major = Number(version.split(".")[0]);
if (!(major >= REQUIRED_MAJOR)) {
  process.stderr.write(
    "BuildKeel needs Node.js " + REQUIRED_MAJOR + " or later. Found Node.js " + version + ".\n" +
      'Install it from https://nodejs.org or with your version manager (for example "nvm install ' + REQUIRED_MAJOR + '"), then start a new session.\n',
  );
  process.exit(1);
}

var entry = process.argv[2];
// bk-launch.cmd passes its arguments as given, with server or hook first, and sets BK_START_SHIFT to have it dropped.
var shift = process.env.BK_START_SHIFT === "1" ? 1 : 0;
delete process.env.BK_START_SHIFT;
// The component reads its own arguments from process.argv.slice(2), as if Node had started it directly.
process.argv.splice(1, 2 + shift, entry);
import(require("node:url").pathToFileURL(entry).href).catch(function (error) {
  var message = error && error.message ? error.message : String(error);
  process.stderr.write("BuildKeel could not start " + entry + ": " + message + "\n");
  var hook = /[\\/]hooks[\\/]main\.js$/.test(entry);
  if (hook) noteHookFailure("The hook program could not start: " + message);
  // Antigravity blocks an edit whose hook ends in an error, and the action must go ahead: answer as a hook that fails
  // while running does, leaving the edit to the user, and end without an error.
  if (hook && asksOnAntigravity()) {
    process.stdout.write('{"decision":"ask"}\n');
    process.exitCode = 0;
    return;
  }
  process.exit(1);
});

// Antigravity's before-edit hook: the one event there that needs a decision.
function asksOnAntigravity() {
  var at = process.argv.indexOf("--host");
  return at >= 0 && process.argv[at + 1] === "antigravity" && process.argv.indexOf("PreToolUse") >= 0;
}

// The hook program could not be loaded, so it cannot say so itself: leave the marker it would have left
// (hook-failed.json in the working tree's local BuildKeel folder), for the next BuildKeel tool result to say.
// The working tree is the nearest folder with BuildKeel's pointer: .buildkeel.yaml at its root, with .buildkeel/
// beside it, or, kept out of the repository, .git/buildkeel.yaml with .git/buildkeel/.
// Cursor runs a hook from the plugin's folder and names the project in CURSOR_PROJECT_DIR: looked in first.
// Antigravity runs it from the plugin's folder too, and names the project only in what the hook is handed.
function noteHookFailure(message) {
  var starts = [process.env.CURSOR_PROJECT_DIR, process.cwd()];
  for (var s = 0; s < starts.length; s++) {
    if (starts[s] && noteHookFailureFrom(starts[s], message)) return;
  }
  var named = foldersHanded();
  for (var n = 0; n < named.length; n++) {
    if (typeof named[n] === "string" && named[n] && noteHookFailureFrom(named[n], message)) return;
  }
}

// The workspace folders named in the hook's input, which nothing has read yet: the program that would have did not load.
function foldersHanded() {
  try {
    if (process.stdin.isTTY) return [];
    var input = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
    return Array.isArray(input.workspacePaths) ? input.workspacePaths : [];
  } catch (unread) {
    void unread;
    return [];
  }
}

function noteHookFailureFrom(start, message) {
  try {
    var fs = require("node:fs");
    var path = require("node:path");
    var dir = path.resolve(start);
    for (;;) {
      var places = [path.join(dir, ".buildkeel"), path.join(dir, ".git", "buildkeel")];
      for (var i = 0; i < places.length; i++) {
        if (!fs.existsSync(places[i] + ".yaml")) continue;
        fs.mkdirSync(places[i], { recursive: true });
        var file = path.join(places[i], "hook-failed.json");
        var before = null;
        try {
          before = JSON.parse(fs.readFileSync(file, "utf8"));
        } catch (unread) {
          // No marker yet, or one that cannot be read. (A named binding: an old Node must still parse this file.)
          void unread;
          before = null;
        }
        var hostAt = process.argv.indexOf("--host");
        var next = before && typeof before.at === "string"
          ? Object.assign({}, before, { times: (before.times || 1) + 1 })
          : { at: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"), host: hostAt >= 0 ? String(process.argv[hostAt + 1] || "") : "", message: message.replace(/\s+/g, " ").slice(0, 300), times: 1 };
        fs.writeFileSync(file, JSON.stringify(next) + "\n");
        return true;
      }
      var parent = path.dirname(dir);
      if (parent === dir) return false;
      dir = parent;
    }
  } catch (unwritten) {
    // Nothing more can be done from here.
    void unwritten;
    return false;
  }
}

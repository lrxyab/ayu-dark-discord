#!/usr/bin/env node
// Compile the Ayu Dark Discord theme to dist/ayu-dark.theme.css
const { execFileSync } = require("node:child_process");
const { existsSync, statSync } = require("node:fs");
const path = require("node:path");

const root = __dirname;
const input = path.join(root, "src", "ayu-dark.theme.scss");
const output = path.join(root, "dist", "ayu-dark.theme.css");

// Prefer a locally installed Dart Sass, otherwise fall back to npx.
// (The `sass` in /usr/sbin on this machine is the old Ruby implementation.)
const localSass = path.join(root, "node_modules", ".bin", "sass");
const useLocal = existsSync(localSass);
const bin = useLocal ? localSass : "npx";
const args = [
  ...(useLocal ? [] : ["--yes", "sass"]),
  "--no-source-map",
  "--style=expanded",
  input,
  output,
];

execFileSync(bin, args, { stdio: "inherit", cwd: root });

const { size } = statSync(output);
console.log(`built ${path.relative(root, output)} (${(size / 1024).toFixed(1)} KiB)`);

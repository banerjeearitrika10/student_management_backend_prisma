// PostToolUse hook: runs the unit tests after Claude edits a source or test file.
// Exit code 2 sends stderr back to Claude so it can fix the failure.
const path = require('node:path');
const { readFileSync } = require('node:fs');
const { spawnSync } = require('node:child_process');

const root = process.env.CLAUDE_PROJECT_DIR || path.resolve(__dirname, '../..');
const { tool_input: input = {} } = JSON.parse(readFileSync(0, 'utf8'));
const file = path.relative(root, path.resolve(root, input.file_path ?? ''));

if (!/^(src|tests)[\\/].*\.js$/.test(file)) process.exit(0);

const result = spawnSync(process.execPath, ['--test'], {
  cwd: root,
  encoding: 'utf8',
  timeout: 50_000,
});

if (result.status !== 0) {
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}${result.error?.message ?? ''}`;
  console.error(`Unit tests failed after editing ${file}:\n${output.slice(-6000)}`);
  process.exit(2);
}

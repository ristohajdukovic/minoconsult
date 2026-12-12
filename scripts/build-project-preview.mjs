import { spawnSync } from 'node:child_process';

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npmCommand, ['run', 'build', '--', '--base=/minoconsult/'], {
  env: { ...process.env, MINO_PROJECT_PREVIEW_BUILD: '1' },
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.error) {
  console.error(`Project preview build failed to start: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);

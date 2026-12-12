import { execFileSync } from 'node:child_process';

function git(args) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function fail(reason) {
  console.error(`Deploy check failed: ${reason}`);
  process.exit(1);
}

try {
  git(['fetch', '--all']);
} catch {
  fail('git fetch --all failed');
}

let branch;
let status;
let head;
let originMain;

try {
  branch = git(['branch', '--show-current']);
  status = git(['status', '--porcelain', '--untracked-files=all']);
  head = git(['rev-parse', '--verify', 'HEAD']);
  originMain = git(['rev-parse', '--verify', 'origin/main']);
} catch {
  fail('could not read branch, worktree, or origin/main');
}

if (branch !== 'main') fail(`current branch is ${branch || '(detached HEAD)'}, expected main`);
if (status) fail('working tree is not clean');
if (head !== originMain) fail('HEAD does not equal origin/main');

let productionConfig;
try {
  productionConfig = git(['show', 'HEAD:.env.production']);
} catch {
  fail('.env.production is missing from HEAD');
}
const configuredProvider = productionConfig.match(/^VITE_HOSTING_PROVIDER=(.*)$/m)?.[1]?.trim() || 'GitHub Pages';
const deploymentProvider = process.env.VITE_HOSTING_PROVIDER?.trim() || configuredProvider;
if (deploymentProvider !== 'GitHub Pages') {
  fail(`configured production host is ${deploymentProvider}; npm run deploy only publishes to GitHub Pages`);
}

console.log('Deploy check passed: clean main matches origin/main.');

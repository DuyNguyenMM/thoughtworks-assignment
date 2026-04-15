'use strict';

const { spawnSync } = require('child_process');
const path = require('path');

const project = process.argv[2];
const tag = process.argv[3];

if (!project || !tag) {
    console.error('Usage: yarn test:pt <project> <tag>');
    console.error('Example: yarn test:pt chromium \'@smoke\'');
    process.exit(1);
}

const playwrightCli = path.join(__dirname, '..', 'node_modules', '@playwright', 'test', 'cli.js');

const result = spawnSync(
    process.execPath,
    [playwrightCli, 'test', `--project=${project}`, '--grep', tag],
    { stdio: 'inherit', cwd: path.join(__dirname, '..') },
);

if (result.error) {
    console.error(result.error);
    process.exit(1);
}

process.exit(result.status === null ? 1 : result.status);

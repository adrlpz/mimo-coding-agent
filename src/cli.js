#!/usr/bin/env node
// src/cli.js — `mimo` CLI: init / doctor / bench
import 'dotenv/config';
import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { promises as fs } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const program = new Command();
program
  .name('mimo')
  .description('Plug Xiaomi MiMo into Claude Code, Cursor, OpenClaw')
  .version('0.1.0');

// ---------- init ----------
program
  .command('init')
  .description('Interactive setup: write .env + tool configs')
  .action(async () => {
    console.log(chalk.bold.magenta('\n  mimo-coding-agent · setup\n'));

    const answers = await inquirer.prompt([
      {
        type: 'password',
        name: 'apiKey',
        message: 'MiMo API key:',
        mask: '*',
        validate: (v) => v.length > 10 || 'paste your real key',
      },
      {
        type: 'input',
        name: 'baseUrl',
        message: 'MiMo base URL:',
        default: 'https://api.xiaomimimo.com/v1',
      },
      {
        type: 'list',
        name: 'model',
        message: 'Default model:',
        choices: ['mimo-v2.5-reason', 'mimo-v2.5-vision', 'mimo-v2.5-tts'],
        default: 'mimo-v2.5-reason',
      },
      {
        type: 'checkbox',
        name: 'targets',
        message: 'Install presets for:',
        choices: [
          { name: 'Claude Code', value: 'claude-code', checked: true },
          { name: 'Cursor', value: 'cursor', checked: true },
          { name: 'OpenClaw', value: 'openclaw', checked: true },
        ],
      },
    ]);

    // Write .env
    const envPath = path.resolve('.env');
    const envContent = [
      `MIMO_API_KEY=${answers.apiKey}`,
      `MIMO_BASE_URL=${answers.baseUrl}`,
      `MIMO_DEFAULT_MODEL=${answers.model}`,
      `MIMO_PROXY_PORT=4040`,
      `MIMO_LOG_LEVEL=info`,
    ].join('\n');
    await fs.writeFile(envPath, envContent + '\n', { mode: 0o600 });
    console.log(chalk.green('  ✓'), 'wrote', chalk.dim(envPath));

    // Install configs
    for (const t of answers.targets) {
      const sp = ora(`installing ${t} preset`).start();
      try {
        await installTarget(t, answers);
        sp.succeed(`${t} configured`);
      } catch (err) {
        sp.fail(`${t}: ${err.message}`);
      }
    }

    console.log(chalk.bold('\n  next:'));
    console.log('   ', chalk.cyan('npm start'), '   # start proxy on :4040');
    console.log('   ', chalk.cyan('mimo doctor'), '  # verify connectivity');
    console.log('   ', chalk.cyan('mimo bench'), '   # run benchmark\n');
  });

async function installTarget(target, cfg) {
  const home = homedir();
  if (target === 'cursor') {
    const dir = path.join(home, '.cursor');
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, 'mimo-provider.json');
    const conf = {
      provider: 'mimo',
      baseUrl: 'http://127.0.0.1:4040/v1',
      models: ['mimo-v2.5-reason', 'mimo-v2.5-vision'],
      apiKeyEnv: 'MIMO_API_KEY',
    };
    await fs.writeFile(file, JSON.stringify(conf, null, 2));
    return;
  }
  if (target === 'claude-code') {
    const dir = path.join(home, '.config', 'claude-code');
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, 'providers.d', 'mimo.json');
    await fs.mkdir(path.dirname(file), { recursive: true });
    const conf = {
      name: 'mimo',
      type: 'openai',
      baseUrl: 'http://127.0.0.1:4040/v1',
      apiKey: '${MIMO_API_KEY}',
      defaultModel: cfg.model,
    };
    await fs.writeFile(file, JSON.stringify(conf, null, 2));
    return;
  }
  if (target === 'openclaw') {
    const file = path.join(home, '.openclaw', 'providers', 'mimo.json');
    await fs.mkdir(path.dirname(file), { recursive: true });
    const conf = {
      id: 'mimo',
      label: 'Xiaomi MiMo V2.5',
      type: 'openai-compatible',
      baseUrl: 'http://127.0.0.1:4040/v1',
      apiKeyEnv: 'MIMO_API_KEY',
      models: [
        { id: 'mimo-v2.5-reason', label: 'MiMo V2.5 Reason' },
        { id: 'mimo-v2.5-vision', label: 'MiMo V2.5 Vision' },
      ],
      systemPromptFile: 'presets/coding.md',
    };
    await fs.writeFile(file, JSON.stringify(conf, null, 2));
    return;
  }
  throw new Error('unknown target ' + target);
}

// ---------- doctor ----------
program
  .command('doctor')
  .description('Verify proxy + upstream + clients')
  .action(async () => {
    const port = process.env.MIMO_PROXY_PORT || 4040;
    const sp = ora('proxy health').start();
    try {
      const r = await fetch(`http://127.0.0.1:${port}/health`);
      const j = await r.json();
      sp.succeed(`proxy ok · upstream ${j.upstream} · model ${j.model}`);
    } catch {
      sp.fail('proxy not running — run `npm start`');
    }

    const sp2 = ora('upstream auth').start();
    try {
      const r = await fetch(`http://127.0.0.1:${port}/v1/models`);
      if (r.ok) sp2.succeed('upstream auth ok');
      else sp2.fail(`upstream ${r.status}`);
    } catch (e) {
      sp2.fail(e.message);
    }
  });

// ---------- bench ----------
program
  .command('bench')
  .description('Run benchmark suite (MiMo vs others on coding tasks)')
  .action(() => {
    const child = spawn('node', ['src/bench.js'], { stdio: 'inherit' });
    child.on('exit', (code) => process.exit(code || 0));
  });

program.parseAsync(process.argv);

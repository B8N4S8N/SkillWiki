#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { installCommand } from './commands/install';
import { searchCommand } from './commands/search';
import { initCommand } from './commands/init';
import { listCommand } from './commands/list';

const program = new Command();

program
  .name('skillwiki')
  .description('CLI for installing skills from Skillwiki')
  .version('0.1.0');

program
  .command('install <slug>')
  .description('Install a skill by its slug')
  .option('-d, --dir <directory>', 'Installation directory', '.cursor/skills')
  .option('-f, --force', 'Overwrite if exists', false)
  .action(installCommand);

program
  .command('search [query]')
  .description('Search for skills')
  .option('-t, --tag <tag>', 'Filter by tag')
  .option('-c, --complexity <level>', 'Filter by complexity (beginner, intermediate, advanced)')
  .option('-l, --limit <number>', 'Number of results', '10')
  .action(searchCommand);

program
  .command('init')
  .description('Initialize skillwiki in your project')
  .option('-d, --dir <directory>', 'Skills directory', '.cursor/skills')
  .action(initCommand);

program
  .command('list')
  .alias('ls')
  .description('List installed skills')
  .option('-d, --dir <directory>', 'Skills directory', '.cursor/skills')
  .action(listCommand);

program.on('--help', () => {
  console.log('');
  console.log(chalk.cyan('Examples:'));
  console.log('  $ skillwiki install react-hooks-best-practices');
  console.log('  $ skillwiki search "react hooks"');
  console.log('  $ skillwiki search --tag typescript --limit 20');
  console.log('  $ skillwiki init');
  console.log('  $ skillwiki list');
  console.log('');
  console.log(chalk.cyan('For more information, visit:'));
  console.log('  https://skillwiki.dev');
});

program.parse();

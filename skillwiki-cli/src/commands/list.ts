import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';

interface ListOptions {
  dir: string;
}

export async function listCommand(options: ListOptions) {
  const spinner = ora('Scanning installed skills...').start();

  try {
    const targetDir = path.resolve(options.dir);
    
    // Check if directory exists
    if (!await fs.pathExists(targetDir)) {
      spinner.fail(chalk.red(`Directory not found: ${targetDir}`));
      console.log(chalk.yellow('Run `skillwiki init` first to set up your skills directory.'));
      process.exit(1);
    }

    // Read directory
    const files = await fs.readdir(targetDir);
    const skillFiles = files.filter(f => f.endsWith('.md') && f !== 'README.md');

    spinner.stop();

    if (skillFiles.length === 0) {
      console.log(chalk.yellow('No skills installed yet.'));
      console.log(chalk.dim('Run `skillwiki search` to find skills to install.'));
      return;
    }

    console.log(chalk.bold(`\nInstalled skills (${skillFiles.length}):\n`));

    for (const file of skillFiles.sort()) {
      const filePath = path.join(targetDir, file);
      const stat = await fs.stat(filePath);
      const slug = file.replace('.md', '');
      
      console.log(`• ${chalk.bold(slug)}`);
      console.log(`  ${chalk.dim('Size:')} ${formatBytes(stat.size)}`);
      console.log(`  ${chalk.dim('Installed:')} ${stat.mtime.toLocaleDateString()}`);
      console.log(`  ${chalk.cyan('skillwiki.dev/skills/' + slug)}`);
      console.log();
    }

  } catch (error) {
    spinner.fail(chalk.red('Failed to list skills'));
    if (error instanceof Error) {
      console.error(chalk.red(error.message));
    }
    process.exit(1);
  }
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

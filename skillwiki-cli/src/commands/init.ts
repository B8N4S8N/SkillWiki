import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';

interface InitOptions {
  dir: string;
}

export async function initCommand(options: InitOptions) {
  const spinner = ora('Initializing skillwiki...').start();

  try {
    const targetDir = path.resolve(options.dir);
    
    // Create directory
    await fs.ensureDir(targetDir);
    
    // Create README
    const readmePath = path.join(targetDir, 'README.md');
    if (!await fs.pathExists(readmePath)) {
      const readmeContent = `# Skills Directory

This directory contains your installed skills from Skillwiki.

## Installation

Install skills using the CLI:

\`\`\`bash
npx skillwiki install <skill-slug>
\`\`\`

## Available Commands

- \`skillwiki search [query]\` - Search for skills
- \`skillwiki list\` - List installed skills
- \`skillwiki install <slug>\` - Install a skill

Learn more at https://skillwiki.dev
`;
      await fs.writeFile(readmePath, readmeContent, 'utf-8');
    }

    // Create .gitignore
    const gitignorePath = path.join(targetDir, '.gitignore');
    if (!await fs.pathExists(gitignorePath)) {
      const gitignoreContent = `# Ignore everything except README and specific skill files
*
!.gitignore
!README.md
`;
      await fs.writeFile(gitignorePath, gitignoreContent, 'utf-8');
    }

    spinner.succeed(chalk.green(`Initialized skillwiki in ${targetDir}`));
    
    console.log('');
    console.log(chalk.cyan('Next steps:'));
    console.log(`  1. Skills will be installed to: ${chalk.underline(targetDir)}`);
    console.log(`  2. Search for skills: ${chalk.cyan('skillwiki search react')}`);
    console.log(`  3. Install your first skill: ${chalk.cyan('skillwiki install <slug>')}`);
    console.log('');
    console.log(chalk.dim('Add this directory to your .gitignore if you don\'t want to commit skills.'));

  } catch (error) {
    spinner.fail(chalk.red('Initialization failed'));
    if (error instanceof Error) {
      console.error(chalk.red(error.message));
    }
    process.exit(1);
  }
}

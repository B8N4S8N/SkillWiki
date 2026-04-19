import fetch from 'node-fetch';
import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.SKILLWIKI_API_URL || 'https://skillwiki.vercel.app/api';

interface InstallOptions {
  dir: string;
  force: boolean;
}

export async function installCommand(slug: string, options: InstallOptions) {
  const spinner = ora(`Fetching skill: ${slug}`).start();

  try {
    // Fetch skill from API
    const response = await fetch(`${API_URL}/skills/${slug}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        spinner.fail(chalk.red(`Skill "${slug}" not found`));
        console.log(chalk.yellow('Try searching for it:'), chalk.cyan(`skillwiki search ${slug}`));
        process.exit(1);
      }
      throw new Error(`API error: ${response.status}`);
    }

    const skill = await response.json() as { name: string; content: string; slug: string };
    
    spinner.text = 'Installing skill...';

    // Ensure directory exists
    const targetDir = path.resolve(options.dir);
    await fs.ensureDir(targetDir);

    // Check if file exists
    const targetFile = path.join(targetDir, `${skill.slug}.md`);
    const fileExists = await fs.pathExists(targetFile);

    if (fileExists && !options.force) {
      spinner.fail(chalk.red(`Skill "${slug}" already exists`));
      console.log(chalk.yellow('Use --force to overwrite'));
      process.exit(1);
    }

    // Write skill file
    await fs.writeFile(targetFile, skill.content, 'utf-8');

    spinner.succeed(chalk.green(`Installed "${skill.name}" to ${targetFile}`));
    
    console.log('');
    console.log(chalk.cyan('Next steps:'));
    console.log(`  1. The skill is now available in your ${options.dir} folder`);
    console.log(`  2. Open it in your editor to review and customize`);
    console.log(`  3. Visit ${chalk.underline(`https://skillwiki.dev/skills/${slug}`)} for documentation`);

  } catch (error) {
    spinner.fail(chalk.red('Failed to install skill'));
    if (error instanceof Error) {
      console.error(chalk.red(error.message));
    }
    process.exit(1);
  }
}

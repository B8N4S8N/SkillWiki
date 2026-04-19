import fetch from 'node-fetch';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.SKILLWIKI_API_URL || 'https://skillwiki.vercel.app/api';

interface SearchOptions {
  tag?: string;
  complexity?: string;
  limit: string;
}

interface Skill {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  complexity: 'beginner' | 'intermediate' | 'advanced';
  downloads_count: number;
  avg_rating: number;
  author?: {
    username: string;
    display_name: string;
  };
}

export async function searchCommand(query: string | undefined, options: SearchOptions) {
  const spinner = ora('Searching skills...').start();

  try {
    // Build search URL
    const params = new URLSearchParams();
    if (query) params.append('search', query);
    if (options.tag) params.append('tag', options.tag);
    if (options.complexity) params.append('complexity', options.complexity);
    params.append('limit', options.limit);

    const response = await fetch(`${API_URL}/skills?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json() as { skills: Skill[] };
    spinner.stop();

    if (!data.skills || data.skills.length === 0) {
      console.log(chalk.yellow('No skills found matching your criteria.'));
      console.log(chalk.dim('Try broadening your search or checking the website for more skills.'));
      return;
    }

    console.log(chalk.bold(`\nFound ${data.skills.length} skill${data.skills.length === 1 ? '' : 's'}:\n`));

    data.skills.forEach((skill, index) => {
      const complexityColor = {
        beginner: chalk.green,
        intermediate: chalk.yellow,
        advanced: chalk.red,
      }[skill.complexity] || chalk.white;

      console.log(`${chalk.cyan(index + 1)}. ${chalk.bold(skill.name)}`);
      
      if (skill.description) {
        console.log(`   ${chalk.dim(skill.description.slice(0, 80))}${skill.description.length > 80 ? '...' : ''}`);
      }
      
      console.log(`   ${complexityColor(skill.complexity)} • ${chalk.blue(skill.downloads_count + ' installs')} • ${chalk.yellow('★ ' + (skill.avg_rating || '0'))}`);
      
      if (skill.author) {
        console.log(`   by ${chalk.dim(skill.author.display_name || skill.author.username)}`);
      }
      
      console.log(`   ${chalk.cyan('skillwiki install ' + skill.slug)}`);
      console.log();
    });

    console.log(chalk.dim('Run `skillwiki install <slug>` to install a skill'));

  } catch (error) {
    spinner.fail(chalk.red('Search failed'));
    if (error instanceof Error) {
      console.error(chalk.red(error.message));
    }
    process.exit(1);
  }
}

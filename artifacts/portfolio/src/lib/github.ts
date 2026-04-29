export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  fork: boolean;
  archived: boolean;
  updated_at: string;
}

// Set the GITHUB_USERNAME environment variable, or update this string directly
const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'atakan-dot-dev';

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers }
    );

    if (!response.ok) {
      console.error(`GitHub API error: ${response.status} ${response.statusText}`);
      return getFallbackRepos();
    }

    const repos: GitHubRepo[] = await response.json();

    return repos
      .filter((repo) => !repo.fork && !repo.archived)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 8);
  } catch (err) {
    console.error('Failed to fetch GitHub repos:', err);
    return getFallbackRepos();
  }
}

function getFallbackRepos(): GitHubRepo[] {
  return [
    {
      name: 'agentic-framework',
      description: 'A modular agentic framework for building AI-powered workflows and multi-agent pipelines.',
      html_url: 'https://github.com/atakandel',
      homepage: null,
      stargazers_count: 0,
      language: 'TypeScript',
      topics: ['ai', 'agents', 'llm'],
      fork: false,
      archived: false,
      updated_at: new Date().toISOString(),
    },
    {
      name: 'llm-training-toolkit',
      description: 'Tools and scripts for fine-tuning and evaluating large language models.',
      html_url: 'https://github.com/atakandel',
      homepage: null,
      stargazers_count: 0,
      language: 'Python',
      topics: ['machine-learning', 'llm', 'fine-tuning'],
      fork: false,
      archived: false,
      updated_at: new Date().toISOString(),
    },
  ];
}

export const REPO_ORDER = ['bones-engine', 'bones_rhi', 'bones_audio'] as const;

export type RepoId = (typeof REPO_ORDER)[number];

export interface RepoStats {
  name: RepoId;
  url: string;
  stars: number | null;
  language: string | null;
  updatedAt: string | null;
  api: boolean;
}

const FALLBACK: Record<RepoId, RepoStats> = {
  'bones-engine': {
    name: 'bones-engine',
    url: 'https://github.com/bundo-technologies/bones-engine',
    stars: null,
    language: 'C++',
    updatedAt: null,
    api: false,
  },
  bones_rhi: {
    name: 'bones_rhi',
    url: 'https://github.com/bundo-technologies/bones_rhi',
    stars: null,
    language: 'Nim',
    updatedAt: null,
    api: false,
  },
  bones_audio: {
    name: 'bones_audio',
    url: 'https://github.com/bundo-technologies/bones_audio',
    stars: null,
    language: 'C',
    updatedAt: null,
    api: false,
  },
};

interface GitHubRepo {
  name: string;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string | null;
}

/**
 * Fetches repo metadata from the GitHub API at build time.
 * Falls back to curated static data if the API is unreachable or rate-limited.
 */
export async function getRepoStats(): Promise<Record<RepoId, RepoStats>> {
  const result: Record<RepoId, RepoStats> = { ...FALLBACK };

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'bundo-technologies-website',
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(
      'https://api.github.com/users/bundo-technologies/repos?per_page=100',
      { headers, signal: AbortSignal.timeout(8000) },
    );

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const repos = (await response.json()) as GitHubRepo[];
    for (const repo of repos) {
      if ((REPO_ORDER as readonly string[]).includes(repo.name)) {
        const id = repo.name as RepoId;
        result[id] = {
          name: id,
          url: repo.html_url,
          stars: repo.stargazers_count,
          language: repo.language ?? result[id].language,
          updatedAt: repo.pushed_at,
          api: true,
        };
      }
    }
  } catch (error) {
    console.warn(
      `[github] Falling back to static repo data: ${(error as Error).message}`,
    );
  }

  return result;
}

export function formatUpdated(iso: string | null, lang: 'en' | 'pt'): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

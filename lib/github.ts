// Public GitHub profile, repositories and events for /developer.
// Cached so the page HTML carries the repositories for crawlers, and the
// unauthenticated GitHub limit (60 requests an hour) is not reached.
import { cacheLife } from "next/cache";

const USERNAME = "ks-official-Sahan";

export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description?: string | null;
  updated_at: string;
  stargazers_count: number;
  language?: string | null;
  topics?: string[];
};

export type GitHubData = {
  error?: boolean;
  message?: string;
  user?: {
    login: string;
    name?: string;
    html_url: string;
    followers: number;
    public_repos: number;
  };
  repos?: Repo[];
  pinned?: Repo[];
  events?: {
    id: string;
    type: string;
    repo: { name: string; url: string };
    created_at: string;
  }[];
};

async function gh(path: string) {
  const headers: HeadersInit = {
    accept: "application/vnd.github+json",
    "user-agent": "questside-dev",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.authorization = `Bearer ${token}`;
  const r = await fetch(`https://api.github.com${path}`, { headers });
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  return r.json();
}

export async function getGitHub(): Promise<GitHubData> {
  "use cache";

  try {
    const [user, repos, events] = await Promise.all([
      gh(`/users/${USERNAME}`),
      gh(`/users/${USERNAME}/repos?per_page=100&sort=updated`),
      gh(`/users/${USERNAME}/events/public?per_page=20`),
    ]);

    const slimRepos: Repo[] = (Array.isArray(repos) ? repos : []).map((r: any) => ({
      id: r.id,
      name: r.name,
      html_url: r.html_url,
      description: r.description,
      updated_at: r.updated_at,
      stargazers_count: r.stargazers_count,
      language: r.language,
      topics: r.topics,
    }));
    const pinnedTopic = slimRepos.filter((r) => (r.topics || []).includes("pinned"));
    const byStars = [...slimRepos].sort((a, b) => b.stargazers_count - a.stargazers_count);
    const pinned = (pinnedTopic.length ? pinnedTopic : byStars).slice(0, 6);

    cacheLife("hours");
    return {
      user: {
        login: user.login,
        name: user.name || "Sahan",
        html_url: user.html_url,
        followers: user.followers,
        public_repos: user.public_repos,
      },
      pinned,
      repos: byStars.slice(0, 12),
      events: (Array.isArray(events) ? events : [])
        .map((e: any) => ({
          id: e.id,
          type: e.type,
          repo: { name: e.repo?.name, url: `https://github.com/${e.repo?.name}` },
          created_at: e.created_at,
        }))
        .slice(0, 20),
    };
  } catch (e) {
    // A failure is retried within minutes instead of being kept for an hour.
    cacheLife("minutes");
    return { error: true, message: e instanceof Error ? e.message : "GitHub error" };
  }
}

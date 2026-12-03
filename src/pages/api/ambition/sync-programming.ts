import type { APIRoute } from 'astro';

const GITHUB_HANDLE_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const LEETCODE_HANDLE_RE = /^[a-zA-Z0-9_-]{1,40}$/;

const LEETCODE_QUERY = `
query userProgrammingSync($username: String!) {
  matchedUser(username: $username) {
    username
    submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
  userContestRanking(username: $username) {
    attendedContestsCount
    rating
  }
}
`;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      githubHandle?: string;
      leetcodeHandle?: string;
    };

    const githubHandle = String(body.githubHandle || '').trim();
    const leetcodeHandle = String(body.leetcodeHandle || '').trim();
    const errors: string[] = [];

    let github: {
      handle: string;
      publicRepos: number;
      followers: number;
      recentRepos: Array<{ name: string; url: string; language?: string; stars: number; description?: string }>;
    } | null = null;

    let leetcode: {
      handle: string;
      totalSolved: number;
      easy: number;
      medium: number;
      hard: number;
      rating: number;
      contests: number;
    } | null = null;

    const tasks: Promise<void>[] = [];

    if (githubHandle) {
      if (!GITHUB_HANDLE_RE.test(githubHandle)) {
        errors.push('Invalid GitHub username format.');
      } else {
        tasks.push(
          (async () => {
            try {
              const headers = {
                Accept: 'application/vnd.github+json',
                'User-Agent': 'rajs-corner-ambition-sync',
              };
              const [userRes, reposRes] = await Promise.all([
                fetch(`https://api.github.com/users/${encodeURIComponent(githubHandle)}`, {
                  headers,
                  signal: AbortSignal.timeout(5000),
                }),
                fetch(
                  `https://api.github.com/users/${encodeURIComponent(githubHandle)}/repos?sort=updated&per_page=8&type=owner`,
                  { headers, signal: AbortSignal.timeout(5000) }
                ),
              ]);

              if (!userRes.ok) {
                errors.push(`GitHub sync failed (${userRes.status}).`);
                return;
              }
              const userData = (await userRes.json()) as {
                login?: string;
                public_repos?: number;
                followers?: number;
              };
              const reposRaw = reposRes.ok ? ((await reposRes.json()) as any[]) : [];
              const recentRepos = (Array.isArray(reposRaw) ? reposRaw : [])
                .filter(r => r && !r.fork && r.html_url)
                .slice(0, 5)
                .map(r => ({
                  name: String(r.name),
                  url: String(r.html_url),
                  language: r.language ? String(r.language) : undefined,
                  stars: Number(r.stargazers_count || 0),
                  description: r.description ? String(r.description).slice(0, 110) : undefined,
                }));

              github = {
                handle: userData.login || githubHandle,
                publicRepos: Number(userData.public_repos || 0),
                followers: Number(userData.followers || 0),
                recentRepos,
              };
            } catch {
              errors.push('GitHub request timed out or is offline.');
            }
          })()
        );
      }
    }

    if (leetcodeHandle) {
      if (!LEETCODE_HANDLE_RE.test(leetcodeHandle)) {
        errors.push('Invalid LeetCode username format.');
      } else {
        tasks.push(
          (async () => {
            try {
              const res = await fetch('https://leetcode.com/graphql', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Referer: 'https://leetcode.com',
                },
                body: JSON.stringify({
                  query: LEETCODE_QUERY,
                  variables: { username: leetcodeHandle },
                }),
                signal: AbortSignal.timeout(5000),
              });
              if (!res.ok) {
                errors.push(`LeetCode sync failed (${res.status}).`);
                return;
              }
              const payload = (await res.json()) as {
                data?: {
                  matchedUser?: {
                    username?: string;
                    submitStatsGlobal?: { acSubmissionNum?: Array<{ difficulty: string; count: number }> };
                  };
                  userContestRanking?: { attendedContestsCount?: number; rating?: number } | null;
                };
              };

              const matched = payload.data?.matchedUser;
              if (!matched) {
                errors.push(`LeetCode user "${leetcodeHandle}" not found.`);
                return;
              }

              const counts = matched.submitStatsGlobal?.acSubmissionNum || [];
              const getDiff = (d: string) => Number(counts.find(c => c.difficulty === d)?.count || 0);
              const ranking = payload.data?.userContestRanking;

              leetcode = {
                handle: matched.username || leetcodeHandle,
                totalSolved: getDiff('All'),
                easy: getDiff('Easy'),
                medium: getDiff('Medium'),
                hard: getDiff('Hard'),
                rating: ranking?.rating ? Math.round(ranking.rating) : 0,
                contests: Number(ranking?.attendedContestsCount || 0),
              };
            } catch {
              errors.push('LeetCode request timed out or is offline.');
            }
          })()
        );
      }
    }

    await Promise.all(tasks);

    return new Response(
      JSON.stringify({
        ok: Boolean(github || leetcode),
        syncedAt: new Date().toISOString().slice(0, 10),
        github,
        leetcode,
        errors,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      }
    );
  } catch {
    return new Response(JSON.stringify({ ok: false, errors: ['Malformed sync request.'] }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

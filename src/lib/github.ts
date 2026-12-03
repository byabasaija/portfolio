/** Stars are shown next to a project only from this count up. */
export const STAR_THRESHOLD = 25;

/**
 * Star count for a GitHub repo ("owner/name"), cached for an hour.
 * Returns null when GitHub can't be reached (for example a rate limit),
 * so pages still render without it.
 */
export async function getStars(repo: string): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: number };
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

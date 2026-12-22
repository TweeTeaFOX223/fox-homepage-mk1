// Backend層を経由したGitHubリポジトリ取得API
import { createApiClient, getApiEnv } from "@/lib/api-client";
import type { GitHubRepository } from "@my-portfolio/shared/types/github";
import { cachedList } from "@/lib/cached-list";

/**
 * GitHubリポジトリ一覧を取得（内部関数）
 */
const getGitHubRepositoriesInternal = async (
  username: string,
  perPage?: number
): Promise<GitHubRepository[]> => {
  const client = createApiClient(getApiEnv());

  const res = await client.github.repositories[":username"].$get({
    param: { username },
    query: perPage ? { per_page: perPage.toString() } : {},
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }

  const data = await res.json();
  return data.repositories;
};

/**
 * GitHubリポジトリ一覧を取得
 * ISRで1時間キャッシュ
 */
export const getGitHubRepositories = cachedList(
  getGitHubRepositoriesInternal,
  "github-repositories",
  "repositories"
);

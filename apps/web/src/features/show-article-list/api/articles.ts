// Backend層を経由した記事取得API
import { createApiClient, getApiEnv } from "@/lib/api-client";
import type { UnifiedArticle } from "@my-portfolio/shared/types/article";
import { cachedList, PartialListError } from "@/lib/cached-list";

/**
 * Qiita + Zenn + Scrapsの統合記事一覧を取得（内部関数）
 */
const getUnifiedArticlesInternal = async (
  zennUsername: string,
  limit?: number
): Promise<UnifiedArticle[]> => {
  const client = createApiClient(getApiEnv());

  const res = await client.articles.unified.$get({
    query: {
      zenn_username: zennUsername,
      limit: limit?.toString(),
    },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} - ${await res.text()}`);
  }

  const { articles, meta } = await res.json();
  // APIとWebは別々にデプロイされるため、古いAPIの応答(metaに項目がない)も受け付ける
  const failedSources = meta?.failed_sources ?? [];
  if (failedSources.length > 0) {
    throw new PartialListError(
      `取得に失敗した記事: ${failedSources.join(", ")}`,
      articles
    );
  }
  return articles;
};

/**
 * Qiita + Zenn + Scrapsの統合記事一覧を取得
 * ISRで1時間キャッシュ
 */
export const getUnifiedArticles = cachedList(
  getUnifiedArticlesInternal,
  "unified-articles",
  "articles"
);

/**
 * Qiita記事のみを取得(個別に取得する必要がある場合)
 */
export async function getQiitaArticles(perPage?: number) {
  const env = getApiEnv();
  const client = createApiClient(env);

  try {
    const res = await client.qiita.articles.$get({
      query: perPage ? { per_page: perPage.toString() } : {},
    });

    if (!res.ok) {
      throw new Error(`Qiita API error: ${res.status}`);
    }

    const data = await res.json();
    return data.articles;
  } catch (error) {
    console.error("Error fetching Qiita articles:", error);
    throw error;
  }
}

/**
 * Zenn記事を取得
 */
export async function getZennArticles(username: string) {
  const env = getApiEnv();
  const client = createApiClient(env);

  try {
    const res = await client.zenn.articles[":username"].$get({
      param: { username },
    });

    if (!res.ok) {
      throw new Error(`Zenn API error: ${res.status}`);
    }

    const data = await res.json();
    return data.articles;
  } catch (error) {
    console.error("Error fetching Zenn articles:", error);
    throw error;
  }
}

/**
 * Zennスクラップを取得
 */
export async function getZennScraps(username: string) {
  const env = getApiEnv();
  const client = createApiClient(env);

  try {
    const res = await client.zenn.scraps[":username"].$get({
      param: { username },
    });

    if (!res.ok) {
      throw new Error(`Zenn Scraps API error: ${res.status}`);
    }

    const data = await res.json();
    return data.scraps;
  } catch (error) {
    console.error("Error fetching Zenn scraps:", error);
    throw error;
  }
}

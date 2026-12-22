import "server-only";
import { unstable_cache } from "next/cache";

const REVALIDATE_SECONDS = 3600; // 1時間
const RETRY_SECONDS = 300; // 5分

/** 一部の取得元だけ失敗したときに、取得できた分を持たせて投げるエラー */
export class PartialListError<T> extends Error {
  constructor(
    message: string,
    readonly items: T[]
  ) {
    super(message);
    this.name = "PartialListError";
  }
}

// ページの再生成間隔は、中で使うキャッシュの最短の期限に合わせられる。
// これを呼んだページは、1時間ではなく5分後に再生成される
const requestEarlyRetry = unstable_cache(async () => true, ["early-retry"], {
  revalidate: RETRY_SECONDS,
});

/**
 * 一覧を1時間キャッシュする。fetchListは失敗時に必ず例外を投げること。
 * (空配列を返すと、それが正常な結果として1時間保存される)
 *
 * - 前回の結果がある場合: unstable_cacheが例外を受け止め、前回の結果を返す
 * - 前回の結果がない場合: 取得できた分だけを返し、5分後に取得し直す
 */
export function cachedList<Args extends unknown[], T>(
  fetchList: (...args: Args) => Promise<T[]>,
  key: string,
  tag: string
) {
  const getCached = unstable_cache(fetchList, [key], {
    revalidate: REVALIDATE_SECONDS,
    tags: [tag],
  });

  return async (...args: Args): Promise<T[]> => {
    // ビルド時(INTERNAL_API_KEYがない)はAPIを呼ばない
    if (process.env.INTERNAL_API_KEY) {
      try {
        return await getCached(...args);
      } catch (error) {
        console.error(`[${key}] 一覧を取得できませんでした:`, error);
        if (error instanceof PartialListError) {
          await requestEarlyRetry();
          return error.items;
        }
      }
    }

    await requestEarlyRetry();
    return [];
  };
}

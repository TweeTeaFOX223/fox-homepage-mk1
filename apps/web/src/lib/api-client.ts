// INTERNAL_API_KEYを扱うため、クライアント側から読み込むとビルドを失敗させる
import "server-only";
import { hc } from "hono/client";
import type { AppType } from "@my-portfolio/api";
import type { ClientResponse } from "hono/client";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// Cloudflare Service Binding の Fetcher 型定義
interface Fetcher {
  fetch: typeof fetch;
}

type Env = {
  API?: Fetcher;
  INTERNAL_API_KEY: string;
};

// 共通APIクライアントの作成
export function createApiClient(env: Env): ReturnType<typeof hc<AppType>> {
  // ビルド時: INTERNAL_API_KEYが空の場合はダミークライアントを返す
  if (!env.INTERNAL_API_KEY) {
    return hc<AppType>("http://localhost:8787", {
      headers: {
        "X-Internal-API-Key": "",
      },
    });
  }

  // ローカル開発環境の判定
  const isDevelopment = !env.API;
  const baseUrl = isDevelopment ? "http://localhost:8787" : "http://localhost";

  // Service Bindingを使う場合のカスタムfetch関数
  const customFetch = isDevelopment
    ? undefined
    : (input: RequestInfo | URL, init?: RequestInit) => {
        // Service BindingのfetchメソッドにRequestオブジェクトを渡す
        const request = new Request(input, init);
        return env.API!.fetch(request);
      };

  const client = hc<AppType>(baseUrl, {
    fetch: customFetch,
    headers: {
      "X-Internal-API-Key": env.INTERNAL_API_KEY,
    },
  });

  return client;
}

// Server Component用のヘルパー
export function getApiEnv(): Env {
  // ビルド時の判定
  if (!process.env.INTERNAL_API_KEY) {
    return {
      API: undefined,
      INTERNAL_API_KEY: '',
    };
  }

  try {
    // Cloudflare context からバインディングを取得
    const { env } = getCloudflareContext();
    // Service Bindingを型アサーションで取得
    const cloudflareEnv = env as any;
    return {
      API: cloudflareEnv.API as Fetcher | undefined,
      INTERNAL_API_KEY: process.env.INTERNAL_API_KEY || '',
    };
  } catch {
    // ローカル開発環境の場合（getCloudflareContext が使えない）
    return {
      API: undefined,
      INTERNAL_API_KEY: process.env.INTERNAL_API_KEY || '',
    };
  }
}

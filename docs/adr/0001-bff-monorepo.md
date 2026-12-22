# 0001: Next.jsとHono.jsの2つのWorkerに分ける

- 状態: 採用
- 決定日: 2025-12-17（コミット `90290c2`）
- 当時の資料: [Claude Code向けの指示書](archive/0001-claude-code-requirements.md)

## 背景

もとは1つのNext.jsアプリが、GitHub、Qiita、ZennのAPIを直接呼び出していた。GitHubのトークンなどの秘密情報を画面を作る側から切り離し、Next.js側が侵害されたときの影響を小さくしたかった。

## 決定

- pnpmとTurborepoのモノレポにし、2つのCloudflare Workerに分ける
  - `apps/web`: Next.js。画面の描画だけを担当する
  - `apps/api`: Hono.js。外部APIの呼び出しをすべて担当し、トークンを持つ
- 2つのWorkerはService Bindingでつなぎ、`X-Internal-API-Key` ヘッダーで認証する
- 型は `packages/shared` とHono RPCで共有する

## 結果

トークンは `apps/api` だけが持つ構成になった。一方で、Workerが2つになり、Service Bindingの設定や、WranglerがOpenNextを誤検出する問題への対応が必要になった。

## 指示書から変わった点

指示書のとおりに作ったあと、次の点を直した。指示書のコードをそのまま使わないこと。

| 指示書の内容 | 今の実装 | 変更したコミット |
|--------------|----------|------------------|
| `routes` を設定しなければ、APIに外部から到達できない | 誤り。`workers.dev` で公開されるため、`workers_dev` と `preview_urls` を `false` にした | `b860428`（2026-12-19） |
| 受け取ったキーと `INTERNAL_API_KEY` を比べるだけの認証 | キーが未設定だと、キーなしのリクエストが通ってしまう。未設定ならエラーを返すようにした | `b860428`（2026-12-19） |
| 設定ファイルは `wrangler.toml` | `wrangler.jsonc` | - |
| Cloudflare KVでのキャッシュ（任意の項目） | 採用していない。Next.jsのISRを使い、R2に保存する | - |
| Next.js 15 | Next.js 16 | `14f0b22`（2026-12-19） |

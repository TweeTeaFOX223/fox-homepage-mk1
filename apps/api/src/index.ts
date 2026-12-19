import { Hono } from 'hono';
import qiita from './routes/qiita';
import zenn from './routes/zenn';
import github from './routes/github';
import articles from './routes/articles';

type Bindings = {
  GITHUB_TOKEN?: string;
  QIITA_TOKEN?: string;
  INTERNAL_API_KEY: string;
};

// Hono RPCの型推論のために、すべてのルートを1つの式でチェーンする
const app = new Hono<{ Bindings: Bindings }>()
  // 内部認証ミドルウェア
  .use('*', async (c, next) => {
    const expectedKey = c.env.INTERNAL_API_KEY;
    // キー未設定時に undefined 同士の比較で認証を通過させない
    if (!expectedKey) {
      console.error('INTERNAL_API_KEY is not configured');
      return c.json({ error: 'Server misconfigured' }, 500);
    }
    if (c.req.header('X-Internal-API-Key') !== expectedKey) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    await next();
  })
  // ヘルスチェック
  .get('/health', (c) => {
    return c.json({ status: 'ok', timestamp: Date.now() });
  })
  // ルートをマウント
  .route('/qiita', qiita)
  .route('/zenn', zenn)
  .route('/github', github)
  .route('/articles', articles);

// 型エクスポート(Hono RPC用)
export type AppType = typeof app;

export default app;

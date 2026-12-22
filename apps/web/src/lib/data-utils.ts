//年月日表示の関数(日本時間)
// Next.jsでtoLocaleDateString()を使うと
// サーバーとクライアントとタイムゾーン不一致でハイドレーションエラーになるので使う
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

export function formatDateJP(dateString: string): string {
  // 9時間進めてからUTCとして読むと、実行環境に関係なく日本時間の日付になる
  const date = new Date(new Date(dateString).getTime() + JST_OFFSET_MS);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}/${month}/${day}`; // 2025/02/22 形式
}

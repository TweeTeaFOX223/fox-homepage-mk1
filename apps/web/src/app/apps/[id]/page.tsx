import { apps } from "@/features/show-apps/config/apps";
import { notFound } from "next/navigation";
import { NEXT_PUBLIC_BASE_URL } from "../../../../config";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// 未登録のIDは即404にする
// (trueのままだと、存在しないURLごとに404ページがR2へ保存される)
export const dynamicParams = false;

export async function generateStaticParams() {
  return apps.map((app) => ({
    id: app.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = apps.find((a) => a.id === id);

  if (!app) {
    return {
      title: "アプリが見つかりません",
    };
  }

  const ogImage = app.imageUrls[0] ?? "/ogp/OGP2.png";

  return {
    metadataBase: new URL(NEXT_PUBLIC_BASE_URL),
    title: app.name,
    description: app.description,
    openGraph: {
      title: `${app.name} - T2フォックスのホームページ`,
      description: app.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = apps.find((a) => a.id === id);

  if (!app) {
    notFound();
  }

  const mainImage = app.imageUrls[0] ?? "/ogp/OGP2.png";

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="p-4 md:p-6 rounded-xl border-2 border-emerald-300 bg-background">
          {/* 戻るボタン */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-6 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            トップページに戻る
          </Link>

          {/* ヘッダー */}
          <div className="mb-8 rounded-xl bg-pink-100/70 p-6 md:p-8 border-2 border-pink-300">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl md:text-4xl font-black text-orange-500/95">
                {app.name}
              </h1>
            </div>
          </div>

          {/* メイン画像 */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-100 mb-8 border-2 border-foreground/15">
            <img
              src={mainImage}
              alt={app.name}
              className="absolute inset-0 h-full w-full object-contain"
              loading="lazy"
            />
          </div>

          {/* アプリ詳細 */}
          <div className="space-y-8">
            {/* 説明 */}
            <div className="bg-white p-6 rounded-xl border-2 border-foreground/15">
              <h2 className="text-xl font-bold mb-4 text-foreground">
                アプリについて
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {app.description}
              </p>
            </div>

            {/* タグ */}
            <div className="bg-white p-6 rounded-xl border-2 border-foreground/15">
              <h2 className="text-xl font-bold mb-4 text-foreground">
                使用技術
              </h2>
              <div className="flex flex-wrap gap-3">
                {app.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 text-sm font-bold rounded-lg bg-foreground/5 text-foreground border-2 border-foreground/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

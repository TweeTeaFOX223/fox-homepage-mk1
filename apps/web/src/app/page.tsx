import type { ReactNode } from "react";
import BaseProfile from "@/features/base-profile/components/BaseProfile";
// import TechInterests from "@/features/interested-technology/components/TechInterests";
import ArticleList from "@/features/show-article-list/components/ArticleList";
import RepositoryList from "@/features/show-github-repository/components/RepositoryList";
import ManualArticleList from "@/features/show-poem-list/components/ManualArticleList";
import AppList from "@/features/show-apps/components/AppList";
import DevReflectionList from "@/features/show-dev-reflection/components/DevReflectionList";
import { NEXT_PUBLIC_BASE_URL } from "../../config";

export const metadata = {
  metadataBase: new URL(NEXT_PUBLIC_BASE_URL),
  title: "T2フォックスのホームページ",
  description: "これはT2フォックスの制作物をまとめたホームページです。",
  openGraph: {
    title: "T2フォックスのホームページ",
    description: "これはT2フォックスの制作物をまとめたホームページです。",
    images: [
      {
        url: "/ogp/OGP2.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

// ISR: 3600秒(1時間)ごとに再生成
export const revalidate = 3600;

/** 半透明の地色から背景の絵が透けないように敷く下地 */
function OpaqueBase({ children }: { children: ReactNode }) {
  return <div className="rounded-xl bg-background">{children}</div>;
}

type SectionCardProps = {
  children: ReactNode;
  className: string;
};

function SectionCard({ children, className }: SectionCardProps) {
  return (
    <OpaqueBase>
      <div className={`rounded-xl border-2 ${className}`}>{children}</div>
    </OpaqueBase>
  );
}

function SectionSeparator() {
  return (
    <div className="my-8 md:my-12 lg:my-16">
      <div className="h-3 w-full rounded-full bg-[repeating-linear-gradient(90deg,#047857_0px,#047857_22px,transparent_22px,transparent_32px)]" />
    </div>
  );
}

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-x-clip">
      <div className="container mx-auto px-4 py-8">
        <h1 className="title-cloud -mt-4 text-4xl lg:text-5xl font-black tracking-wide text-orange-400">
          <span className="title-cloud-text">
            <span className="block sm:inline">T2フォックス</span>
            <span className="block sm:inline">のホームページ</span>
          </span>
        </h1>
        <section id="profile" className="mt-4 scroll-my-16">
          <OpaqueBase>
            <BaseProfile />
          </OpaqueBase>
        </section>

        <SectionSeparator />

        <section id="apps" className="scroll-my-16">
          <SectionCard
            className="bg-pink-100/70 border-pink-300"
          >
            <div className="md:hidden">
              <AppList limit={3} />
            </div>
            <div className="hidden md:block">
              <AppList limit={5} />
            </div>
          </SectionCard>
        </section>

        {/* <section id="interest-tech" className="mt-8 scroll-my-16">
          <SectionCard
            className="bg-slate-50 border-slate-300"
          >
            <TechInterests />
          </SectionCard>
        </section> */}

        <SectionSeparator />

        <section id="dev-reflection" className="scroll-my-16">
          <SectionCard
            className="bg-amber-100/70 border-amber-300"
          >
            <DevReflectionList />
          </SectionCard>
        </section>

        <SectionSeparator />

        <section id="poem-articles" className="scroll-my-16">
          <SectionCard
            className="bg-orange-100/70 border-orange-300"
          >
            {/* ここに最新の記事 */}
            <ManualArticleList />
          </SectionCard>
        </section>

        <SectionSeparator />

        <section id="tech-articles" className="scroll-my-16">
          <SectionCard
            className="bg-sky-100/70 border-sky-300"
          >
            {/* ここに最新の記事 */}
            <div className="md:hidden">
              <ArticleList limit={3} />
            </div>
            <div className="hidden md:block">
              <ArticleList limit={5} />
            </div>
          </SectionCard>
        </section>

        <SectionSeparator />

        <section id="products" className="scroll-my-16">
          <SectionCard
            className="bg-emerald-100/70 border-emerald-300"
          >
            {/* ここに最新にリポジトリ */}
            <div className="md:hidden">
              <RepositoryList limit={3} />
            </div>
            <div className="hidden md:block">
              <RepositoryList limit={5} />
            </div>
          </SectionCard>
        </section>
      </div>
    </main>
  );
}

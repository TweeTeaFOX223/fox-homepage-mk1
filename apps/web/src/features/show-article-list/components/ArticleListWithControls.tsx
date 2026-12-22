"use client";

import { useState, useMemo } from "react";
import type { UnifiedArticle } from "@my-portfolio/shared/types/article";
import CommonArticleCard from "./CommonArticleCard";
import ArticleListRow from "./ArticleListRow";
import ListControls, { SortOrder, ViewMode } from "@/components/ListControls";

interface ArticleListWithControlsProps {
  articles: UnifiedArticle[];
}

export default function ArticleListWithControls({
  articles,
}: ArticleListWithControlsProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  // 作成日で並べる。公開後に更新した記事が少なく、更新日で並べてもほぼ同じ順になるため
  const sortedArticles = useMemo(() => {
    return [...articles].sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);

      if (sortOrder === "desc") {
        return dateB.getTime() - dateA.getTime();
      } else {
        return dateA.getTime() - dateB.getTime();
      }
    });
  }, [articles, sortOrder]);

  return (
    <>
      <ListControls
        sortOrder={sortOrder}
        viewMode={viewMode}
        onSortOrderChange={setSortOrder}
        onViewModeChange={setViewMode}
      />

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {sortedArticles.map((article) => (
            <CommonArticleCard key={article.url} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {sortedArticles.map((article) => (
            <ArticleListRow key={article.url} article={article} />
          ))}
        </div>
      )}
    </>
  );
}

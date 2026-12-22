"use client";

// import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LayoutGrid, List, ArrowUpDown } from "lucide-react";

export type SortField = "created" | "updated";
export type SortOrder = "desc" | "asc";
export type ViewMode = "grid" | "list";

interface ListControlsProps {
  /** 作成日/最終更新日の切り替え。省略すると表示しない */
  sortFieldControl?: {
    value: SortField;
    onChange: (field: SortField) => void;
  };
  onSortOrderChange: (order: SortOrder) => void;
  onViewModeChange: (mode: ViewMode) => void;
  sortOrder: SortOrder;
  viewMode: ViewMode;
}

export default function ListControls({
  sortFieldControl,
  onSortOrderChange,
  onViewModeChange,
  sortOrder,
  viewMode,
}: ListControlsProps) {
  return (
    <div className="flex flex-col gap-4 p-4 mb-4 bg-white border-2 border-foreground/15 rounded-lg md:flex-row md:flex-wrap md:items-center">
      {/* ソートフィールド選択 */}
      {sortFieldControl && (
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-muted-foreground">
            並び替え:
          </span>
          <div className="flex gap-1">
            <Button
              variant={sortFieldControl.value === "created" ? "default" : "outline"}
              size="sm"
              onClick={() => sortFieldControl.onChange("created")}
              className="text-xs"
            >
              作成日
            </Button>
            <Button
              variant={sortFieldControl.value === "updated" ? "default" : "outline"}
              size="sm"
              onClick={() => sortFieldControl.onChange("updated")}
              className="text-xs"
            >
              最終更新日
            </Button>
          </div>
        </div>
      )}

      {/* ソート順序選択 */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-muted-foreground">
          順序:
        </span>
        <div className="flex gap-1">
          <Button
            variant={sortOrder === "desc" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortOrderChange("desc")}
            className="text-xs flex items-center gap-1"
          >
            <ArrowUpDown className="w-3 h-3" />
            新しい順
          </Button>
          <Button
            variant={sortOrder === "asc" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortOrderChange("asc")}
            className="text-xs flex items-center gap-1"
          >
            <ArrowUpDown className="w-3 h-3" />
            古い順
          </Button>
        </div>
      </div>

      {/* 表示モード選択 */}
      <div className="flex items-center gap-2 md:ml-auto">
        <span className="text-sm font-semibold text-muted-foreground">
          表示:
        </span>
        <div className="flex gap-1">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => onViewModeChange("grid")}
            className="text-xs flex items-center gap-1"
          >
            <LayoutGrid className="w-3 h-3" />
            タイル
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => onViewModeChange("list")}
            className="text-xs flex items-center gap-1"
          >
            <List className="w-3 h-3" />
            一覧
          </Button>
        </div>
      </div>
    </div>
  );
}

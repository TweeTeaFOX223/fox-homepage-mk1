"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AppItem } from "../config/apps";
import AppDemoLink from "./AppDemoLink";

export default function AppListRow({ app }: { app: AppItem }) {
  const previewImage = app.imageUrls?.[0];

  return (
    <Card className="flex flex-col gap-3 p-4 bg-white border-2 border-foreground/25 rounded-lg hover:border-foreground/50 transition-colors duration-150">
      <a
        href={app.appUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-4"
      >
        <div className="flex-1 min-w-0">
          <CardHeader className="p-0">
            <CardTitle className="text-base sm:text-lg">{app.name}</CardTitle>
          </CardHeader>
          <CardContent className="p-0 space-y-2">
            <p
              className="text-sm text-muted-foreground line-clamp-3 cursor-help"
              title={app.description}
            >
              {app.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="px-2 py-1 rounded-md bg-orange-50 text-foreground border border-orange-500/25">
                {app.deploymentType}
              </span>
              {app.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded-md bg-foreground/5 text-foreground border border-foreground/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </CardContent>
        </div>
        {previewImage && (
          <div className="flex-shrink-0 h-16 w-24 overflow-hidden rounded-md border border-foreground/10 bg-foreground/5">
            <img
              src={previewImage}
              alt={`${app.name}のサムネイル`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}
      </a>
      {app.demoUrl && (
        <AppDemoLink
          name={app.name}
          href={app.demoUrl}
          className="self-start"
        />
      )}
    </Card>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ViewAllCardProps {
  href: string;
  title: string;
  totalCount: number;
  stats: { label: string; count: number }[];
}

export default function ViewAllCard({
  href,
  title,
  totalCount,
  stats
}: ViewAllCardProps) {
  return (
    <Link href={href} className="block h-full">
      <Card className="group flex flex-col h-full p-2 bg-amber-50 border-2 border-amber-400 rounded-lg hover:border-amber-600 transition-colors duration-150 overflow-hidden cursor-pointer">
        <CardHeader>
          <CardTitle className="text-base sm:text-lg flex items-center justify-between">
            <span className="font-bold">{title}</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-1" />
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-grow space-y-3">
          <div className="text-xl font-bold text-orange-700">
            全部で {totalCount} 個あります
          </div>

          <div className="space-y-2">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-3 py-2 rounded-md bg-white border border-foreground/15"
              >
                <span className="text-sm font-medium">{stat.label}</span>
                <span className="text-sm font-bold text-orange-700">{stat.count} 個</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

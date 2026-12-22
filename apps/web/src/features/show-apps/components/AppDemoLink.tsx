import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

type AppDemoLinkProps = {
  name: string;
  href: string;
  className?: string;
};

/** ブラウザで動くアプリを直接開くリンク */
export default function AppDemoLink({ name, href, className }: AppDemoLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name}を今すぐ使う`}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md bg-orange-700 px-4 py-2 text-sm font-bold text-white hover:bg-orange-800 transition-colors",
        className
      )}
    >
      今すぐ使う
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

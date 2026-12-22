export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t-2 border-emerald-300 bg-emerald-50">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 sm:flex-1">
            <div className="text-lg font-black tracking-wide text-emerald-900">
              T2-FOX / TweeTea The Fox
            </div>
            <p className="text-xs text-emerald-900">
              © {currentYear} T2フォックス / ツイーティ・ザ・フォックス. All
              rights reserved.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end sm:justify-end sm:ml-6">
            <a
              href="https://github.com/TweeTeaFOX223/fox-homepage-mk1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border-2 border-emerald-600 bg-white px-3 py-1.5 text-xs font-bold text-emerald-900 transition-colors duration-150 hover:bg-emerald-100 lg:px-4 lg:py-2 lg:text-sm"
            >
              このサイトのGitHubのリポジトリ
              <span className="hidden lg:inline text-[10px] font-semibold text-emerald-900">
                github.com/TweeTeaFOX223/fox-homepage-mk1
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

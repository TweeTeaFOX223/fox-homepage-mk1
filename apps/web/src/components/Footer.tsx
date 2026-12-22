export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-grass flex w-full items-center">
      {/* 文字は、どの画面幅でも途中で折り返さない一番大きいサイズにしている */}
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-6 pt-7 pb-4 whitespace-nowrap text-emerald-950">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-black tracking-wide leading-tight text-xl min-[375px]:text-2xl sm:text-[22px] md:text-[28px] xl:text-[32px]">
              T2-FOX / TweeTea The Fox
            </div>
            <p className="mt-1 font-medium leading-snug text-xs min-[360px]:text-[13px] min-[375px]:text-sm sm:text-[13px] md:text-base xl:text-lg">
              <span className="block lg:inline">
                © {currentYear} T2フォックス / ツイーティ・ザ・フォックス.
              </span>{" "}
              <span className="block lg:inline">All rights reserved.</span>
            </p>
          </div>
          <a
            href="https://github.com/TweeTeaFOX223/fox-homepage-mk1"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto inline-flex flex-col rounded-md border-2 border-emerald-800 bg-white px-3 py-2 font-bold leading-tight text-emerald-900 transition-colors duration-150 hover:bg-emerald-100 text-base min-[375px]:text-lg sm:text-sm md:text-lg xl:text-xl"
          >
            このサイトのGitHubのリポジトリ
            <span className="hidden lg:inline font-semibold text-sm xl:text-base">
              github.com/TweeTeaFOX223/fox-homepage-mk1
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

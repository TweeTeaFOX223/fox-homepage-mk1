"use client";

import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Twitter, Github } from "lucide-react";

// 文字は幅320pxから改行なしで収まる大きさにしている。
// 文言を長くするときは、320px・640px・1024px・1280pxの幅ではみ出さないか確認する
const labelText = "text-[13px] sm:text-base lg:text-[15px] xl:text-lg font-bold leading-tight";
const valueText = "text-xs min-[375px]:text-[13px] sm:text-base lg:text-sm xl:text-base font-bold leading-tight text-foreground";
const listText = "space-y-0.5 text-xs min-[375px]:text-[13px] sm:text-sm lg:text-[13px] xl:text-[15px] font-bold leading-snug text-foreground";
// ロゴ・名前・説明の並び。640px未満では説明をロゴの下に回し、横幅をすべて使う
const snsGrid = "grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-1.5 gap-y-0.5 sm:gap-x-2.5 sm:gap-y-0";
const snsLogo = "sm:row-span-2 w-7 h-7 sm:w-11 sm:h-11 xl:w-14 xl:h-14 rounded-full flex items-center justify-center text-white shadow-lg flex-shrink-0";
const snsLogoImage = "w-4 h-4 sm:w-6 sm:h-6 xl:w-8 xl:h-8";
const snsName = "self-center sm:self-end font-bold text-xs min-[360px]:text-[13px] sm:text-base xl:text-lg leading-tight";
const snsNote = "col-span-2 sm:col-span-1 sm:self-start text-[10px] min-[360px]:text-[11px] min-[390px]:text-xs xl:text-sm leading-tight tracking-tighter min-[360px]:tracking-normal text-muted-foreground";
const smallName = "font-bold text-xs sm:text-base xl:text-lg leading-tight";
const smallId = "text-[10px] min-[360px]:text-[11px] sm:text-xs lg:text-[11px] xl:text-[13px] lg:tracking-tight xl:tracking-normal font-bold leading-tight text-foreground";

export default function BaseProfile() {
  const avatarSrc = "/icon/my-icon.webp";
  const [isAvatarLoaded, setIsAvatarLoaded] = useState(false);

  return (
    <div className="w-full whitespace-nowrap">
      {/* 1枚のカードとしてまとめる */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-500/10 via-lime-500/10 to-teal-500/10 border-2 border-amber-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(252,211,77,0.14),transparent_55%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(45,212,191,0.12),transparent_55%)]"></div>

        {/* ヘッダー */}
        <div className="relative px-2 pt-3 pb-2">
          <h1 className="text-3xl md:text-4xl font-black text-center text-orange-500/95">
            プロフィール
          </h1>
          <p className="text-muted-foreground flex items-center justify-center mt-1">
            名刺的な簡易自己紹介です。
          </p>
        </div>

        {/* メイングリッド - 2カラム構造 */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-1.5 sm:gap-3 p-1 min-[360px]:p-1.5 sm:p-3 pt-0 sm:pt-0">
          {/* 左側カラム */}
          <div className="relative overflow-hidden rounded-xl border-2 border-emerald-500/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-1 min-[360px]:p-1.5 sm:p-3">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1),transparent_50%)]"></div>
            <div className="relative grid grid-cols-[minmax(0,1fr)_max-content] sm:grid-cols-2 gap-1.5 sm:gap-2.5 h-full">
              {/* アイコン */}
              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-60 xl:max-w-64 aspect-square">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 rounded-full blur-2xl opacity-50"></div>
                  <Avatar
                    data-loaded={isAvatarLoaded}
                    className="relative w-full h-full border-4 border-amber-200/70 ring-2 ring-inset ring-amber-400/50 shadow-[0_0_0_rgba(0,0,0,0)] transition-shadow duration-300 hover:shadow-[0_0_96px_rgba(251,191,36,0.85)]"
                  >
                    <span className="avatar-load-cover" aria-hidden="true" />
                    <AvatarImage
                      src={avatarSrc}
                      alt="T2フォックスのアイコン"
                      className="object-cover rounded-full"
                      onLoad={() => {
                        setTimeout(() => setIsAvatarLoaded(true), 120);
                      }}
                    />
                    <AvatarFallback className="avatar-fallback-fx bg-amber-400/50">
                      <span className="sr-only">T2</span>
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>

              {/* 名前 */}
              <div className="border-2 border-emerald-500/30 rounded-lg px-1.5 py-2 bg-gradient-to-r from-emerald-50/50 to-teal-50/50 flex flex-col justify-center gap-1.5 sm:gap-2 text-center">
                <div>
                  <p className={`${labelText} text-emerald-700`}>正式の名前：</p>
                  <p className={valueText}>ツイーティ・ザ・フォックス</p>
                </div>
                <div>
                  <p className={`${labelText} text-teal-700`}>略式の名前：</p>
                  <p className={valueText}>T2フォックス／T2-FOX</p>
                </div>
                <div>
                  <p className={`${labelText} text-teal-700`}>ホームページ：</p>
                  <p className={valueText}>home.t2fox.workers.dev</p>
                </div>
                <div>
                  <p className={`${labelText} text-teal-700`}>活動全般で重視：</p>
                  <p className={valueText}>所属勢力 or 自分自身の</p>
                  <p className={valueText}>「目標達成・任務完遂」</p>
                </div>
              </div>

              {/* 主な活動内容 - 1列 */}
              <div className="col-span-2 sm:col-span-1 border-2 border-cyan-500/30 rounded-lg px-1 py-1.5 sm:py-2 bg-gradient-to-r from-cyan-50/50 to-emerald-50/50 text-center">
                <p className={`${labelText} mb-1 text-cyan-700`}>主な活動内容：</p>
                <ul className={listText}>
                  <li>PC作業効率化ツール開発</li>
                  <li>SNSや電子掲示板の文章分析</li>
                  <li>UnityかUEでゲーム開発(予定)</li>
                </ul>
              </div>

              {/* 取り扱い可能な技術 - 1列 */}
              <div className="col-span-2 sm:col-span-1 border-2 border-emerald-500/30 rounded-lg px-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-50/50 to-teal-50/50 text-center">
                <p className={`${labelText} mb-1 text-emerald-700`}>主な取り扱い技術：</p>
                <div className={listText}>
                  <p>TypeScript・Python・C#(Unity)</p>
                  <p>Cloudflare(Workers・D1・R2)</p>
                  <p>GitHub Actions(ビルド/デプロイ)</p>
                </div>
              </div>
            </div>
          </div>

          {/* 右側カラム - SNSリンク */}
          <div className="relative overflow-hidden rounded-xl border-2 border-emerald-500/20 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 p-1 min-[360px]:p-1.5 sm:p-3">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl -translate-y-32 translate-x-32"></div>
            <div className="relative grid grid-cols-[minmax(0,1fr)_max-content] sm:grid-cols-10 gap-1.5 sm:gap-2.5 h-full">
              {/* X(Twitter) - 6列 */}
              <div className="sm:col-span-6 border-2 border-[#1DA1F2]/30 rounded-lg bg-gradient-to-r from-[#1DA1F2]/5 to-[#1DA1F2]/10 hover:from-[#1DA1F2]/20 hover:to-[#1DA1F2]/30 hover:border-[#1DA1F2]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#1DA1F2]/20 hover:-translate-y-1">
                <a
                  href="https://x.com/TweeTeaFOX223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center h-full px-1 min-[360px]:px-1.5 py-1.5 sm:px-3 sm:py-2.5"
                >
                  <div className={snsGrid}>
                    <div className={`${snsLogo} bg-[#000000]`}>
                      <img
                        src="/social_logo/x_logo.svg"
                        alt="X"
                        className={snsLogoImage}
                      />
                    </div>
                    <div className="contents">
                      <div className={snsName}>
                        X:@TweeTeaFOX223
                      </div>
                      <div className={snsNote}>
                        開発関連の話題に超特化
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* Twilog - 4列 */}
              <div className="sm:col-span-4 border-2 border-[#00BFFF]/30 rounded-lg bg-gradient-to-r from-[#00BFFF]/5 to-[#00BFFF]/10 hover:from-[#00BFFF]/20 hover:to-[#00BFFF]/30 hover:border-[#00BFFF]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#00BFFF]/20 hover:-translate-y-1">
                <a
                  href="https://twilog.togetter.com/TweeTeaFOX223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center h-full px-1 min-[360px]:px-1.5 py-1.5 sm:px-3 sm:py-2.5"
                >
                  <div className={snsGrid}>
                    <div className={`${snsLogo} bg-[#00BFFF]`}>
                      <Twitter className={snsLogoImage} />
                    </div>
                    <div className="contents">
                      <div className={snsName}>
                        Twilog
                      </div>
                      <div className={snsNote}>
                        Xログ検索
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* GitHub */}
              <div className="col-span-2 sm:col-span-10 border-2 border-[#333333]/30 rounded-lg bg-gradient-to-r from-[#333333]/5 to-[#333333]/10 hover:from-[#333333]/20 hover:to-[#333333]/30 hover:border-[#333333]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#333333]/20 hover:-translate-y-1">
                <a
                  href="https://github.com/TweeTeaFOX223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center h-full px-1 min-[360px]:px-1.5 py-1.5 sm:px-3 sm:py-2.5"
                >
                  <div className={snsGrid}>
                    <div className={`${snsLogo} bg-[#333333]`}>
                      <Github className={snsLogoImage} />
                    </div>
                    <div className="contents">
                      <div className={snsName}>
                        GitHub：@TweeTeaFOX223
                      </div>
                      <div className={snsNote}>
                        作業場。アプリの公開先/配布先。READMEに説明書完備
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* Discord */}
              <div className="col-span-2 sm:col-span-10 border-2 border-[#5865F2]/30 rounded-lg bg-gradient-to-r from-[#5865F2]/5 to-[#5865F2]/10 hover:from-[#5865F2]/20 hover:to-[#5865F2]/30 hover:border-[#5865F2]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#5865F2]/20 hover:-translate-y-1">
                <a
                  href="http://discordapp.com/users/1106287236456136797"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center h-full px-1 min-[360px]:px-1.5 py-1.5 sm:px-3 sm:py-2.5"
                >
                  <div className={snsGrid}>
                    <div className={`${snsLogo} bg-[#5865F2]`}>
                      <img
                        src="/social_logo/Discord-Symbol-White.svg"
                        alt="Discord"
                        className={snsLogoImage}
                      />
                    </div>
                    <div className="contents">
                      <div className={snsName}>
                        Discord：@tweetea_the_fox
                      </div>
                      <div className={snsNote}>
                        主要な連絡手段。開発関係のチーム作業の主力ツール
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* note/Zenn/Qiita/Gist - 4個セット */}
              <div className="col-span-2 sm:col-span-10 grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 lg:gap-1.5 xl:gap-2">
                {/* note */}
                <div className="border-2 border-[#41C9B4]/30 rounded-lg bg-gradient-to-r from-[#41C9B4]/5 to-[#41C9B4]/10 hover:from-[#41C9B4]/20 hover:to-[#41C9B4]/30 hover:border-[#41C9B4]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#41C9B4]/20 hover:-translate-y-1">
                  <a
                    href="https://note.com/tweeteafox300"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-full min-h-11 py-1.5 px-1"
                  >
                    <div className="flex flex-col items-center gap-0.5 text-center">
                      <div className={smallName}>note</div>
                      <div className={smallId}>
                        @tweeteafox300
                      </div>
                    </div>
                  </a>
                </div>

                {/* Zenn */}
                <div className="border-2 border-[#3EA8FF]/30 rounded-lg bg-gradient-to-r from-[#3EA8FF]/5 to-[#3EA8FF]/10 hover:from-[#3EA8FF]/20 hover:to-[#3EA8FF]/30 hover:border-[#3EA8FF]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#3EA8FF]/20 hover:-translate-y-1">
                  <a
                    href="https://zenn.dev/tweeteafox300"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-full min-h-11 py-1.5 px-1"
                  >
                    <div className="flex flex-col items-center gap-0.5 text-center">
                      <div className={smallName}>Zenn</div>
                      <div className={smallId}>
                        @tweeteafox300
                      </div>
                    </div>
                  </a>
                </div>

                {/* Qiita */}
                <div className="border-2 border-[#55C500]/30 rounded-lg bg-gradient-to-r from-[#55C500]/5 to-[#55C500]/10 hover:from-[#55C500]/20 hover:to-[#55C500]/30 hover:border-[#55C500]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#55C500]/20 hover:-translate-y-1">
                  <a
                    href="https://qiita.com/tweeteafox300"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-full min-h-11 py-1.5 px-1"
                  >
                    <div className="flex flex-col items-center gap-0.5 text-center">
                      <div className={smallName}>Qiita</div>
                      <div className={smallId}>
                        @tweeteafox300
                      </div>
                    </div>
                  </a>
                </div>

                {/* Gist */}
                <div className="border-2 border-[#6e5494]/30 rounded-lg bg-gradient-to-r from-[#6e5494]/5 to-[#6e5494]/10 hover:from-[#6e5494]/20 hover:to-[#6e5494]/30 hover:border-[#6e5494]/60 transition-all duration-300 hover:shadow-lg hover:shadow-[#6e5494]/20 hover:-translate-y-1">
                  <a
                    href="https://gist.github.com/TweeTeaFOX223"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-full min-h-11 py-1.5 px-1"
                  >
                    <div className="flex flex-col items-center gap-0.5 text-center">
                      <div className={smallName}>Gist</div>
                      <div className={smallId}>
                        @TweeTeaFOX223
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

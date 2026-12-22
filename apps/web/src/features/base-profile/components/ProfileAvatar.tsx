"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const AVATAR_SRC = "/icon/my-icon.webp";

// 出現時のモザイクの細かさ(1辺のドット数)と、切り替える間隔
const MOSAIC_STEPS = [5, 8, 13, 22, 40, 72];
const MOSAIC_INTERVAL_MS = 150;

// アイコンの水玉とキツネの色
const DOT_COLORS = ["#40d0cc", "#a8f848", "#ffd817", "#ff8a2b", "#ffffff"];

// 位置と大きさの単位はcqw(アイコンの直径の1%)。
// 三角関数の結果は環境で末尾の桁が変わりうるため、丸めてサーバーとクライアントで揃える
const dotStyle = (
  angle: number,
  radius: number,
  size: number,
  color: string,
  delay = 0
) =>
  ({
    "--x": `${(Math.cos(angle) * radius).toFixed(1)}cqw`,
    "--y": `${(Math.sin(angle) * radius).toFixed(1)}cqw`,
    "--size": `${size}cqw`,
    "--color": color,
    "--delay": `${delay.toFixed(2)}s`,
  }) as CSSProperties;

// 出現時に飛び散るドット。アイコンの縁(--x0, --y0)から、カードの外(--x, --y)まで飛ぶ。
// 距離の単位は--burst-unitで、アイコンが小さいスマホでもカードの外に届く長さにしている
const BURST_DOTS = Array.from({ length: 56 }, (_, i) => {
  const angle = (i / 56) * Math.PI * 2 + (i % 3) * 0.08;
  const radius = 85 + ((i * 47) % 116);
  const distance = (ratio: number) =>
    `calc(${(ratio * radius).toFixed(1)} * var(--burst-unit))`;
  return {
    ...dotStyle(
      angle,
      46,
      [4.5, 6.5, 8.5][i % 3],
      DOT_COLORS[i % DOT_COLORS.length]
    ),
    "--x0": `${(Math.cos(angle) * 46).toFixed(1)}cqw`,
    "--y0": `${(Math.sin(angle) * 46).toFixed(1)}cqw`,
    "--x": distance(Math.cos(angle)),
    "--y": distance(Math.sin(angle)),
  } as CSSProperties;
});

// 出現後にまたたくドット。隣の枠と重ならないよう、斜めの四隅に3つずつ置く
const TWINKLE_DOTS = Array.from({ length: 12 }, (_, i) =>
  dotStyle(
    Math.PI / 4 + Math.floor(i / 3) * (Math.PI / 2) + ((i % 3) - 1) * 0.3,
    [57, 65, 58][i % 3],
    [4.5, 6, 5][(i + Math.floor(i / 3)) % 3],
    DOT_COLORS[i % 4],
    ((i * 5) % 12) / 6
  )
);

/** アイコンの中央を正方形に切り抜き、粗いドットにして描く */
function drawMosaic(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  dots: number
) {
  const side = Math.min(image.naturalWidth, image.naturalHeight);
  canvas.width = dots;
  canvas.height = dots;
  const context = canvas.getContext("2d");
  if (!context) return;
  // 大きく縮小するため、既定の設定では一部の画素だけが使われて色が荒れる
  context.imageSmoothingQuality = "high";
  context.drawImage(
    image,
    (image.naturalWidth - side) / 2,
    (image.naturalHeight - side) / 2,
    side,
    side,
    0,
    0,
    dots,
    dots
  );
}

export default function ProfileAvatar() {
  const [phase, setPhase] = useState<"loading" | "mosaic" | "done">("loading");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const reveal = (image: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (
      !canvas ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("done");
      return;
    }

    let step = 0;
    clearInterval(timerRef.current);
    drawMosaic(canvas, image, MOSAIC_STEPS[step]);
    setPhase("mosaic");
    timerRef.current = setInterval(() => {
      step += 1;
      if (step < MOSAIC_STEPS.length) {
        drawMosaic(canvas, image, MOSAIC_STEPS[step]);
      } else {
        clearInterval(timerRef.current);
        setPhase("done");
      }
    }, MOSAIC_INTERVAL_MS);
  };

  return (
    <div
      data-phase={phase}
      className="avatar-fx relative w-full max-w-60 xl:max-w-64 aspect-square"
    >
      <div className="avatar-stage">
        <div className="avatar-glow" />
        <div aria-hidden="true">
          {TWINKLE_DOTS.map((style, i) => (
            <span
              key={i}
              className="avatar-dot avatar-dot--twinkle"
              style={style}
            />
          ))}
        </div>
        <Avatar className="relative w-full h-full border-4 border-amber-200/70 ring-2 ring-inset ring-amber-400/50 shadow-[0_0_0_rgba(0,0,0,0)] transition-shadow duration-300 hover:shadow-[0_0_96px_rgba(251,191,36,0.85)]">
          {/* 読み込み中は黄色い面、出現中はモザイクとして画像の上に重ねる */}
          <canvas ref={canvasRef} className="avatar-mosaic" aria-hidden="true" />
          <AvatarImage
            src={AVATAR_SRC}
            alt="T2フォックスのアイコン"
            className="object-cover rounded-full"
            onLoad={(event) => reveal(event.currentTarget)}
          />
          <AvatarFallback className="avatar-fallback-fx bg-amber-400/50">
            <span className="sr-only">T2</span>
          </AvatarFallback>
        </Avatar>
      </div>
      {/* 名前の枠などに隠れないよう、飛び散るドットだけを手前に重ねる */}
      <div className="avatar-stage z-10 pointer-events-none" aria-hidden="true">
        {BURST_DOTS.map((style, i) => (
          <span key={i} className="avatar-dot avatar-dot--burst" style={style} />
        ))}
      </div>
    </div>
  );
}

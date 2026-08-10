import { useLayoutEffect, useState } from "react";

const SIZE = 58; // hex circumradius
const HEX_W = Math.sqrt(3) * SIZE;
const HEX_H = SIZE * 2;
const ROWS = 5;
const COLS = 4;
const INSET = 0.93; // shrinks each tile slightly to leave a thin grout line

function useBreakpointScale() {
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 640) setScale(0.6);
      else if (w < 1024) setScale(0.85);
      else setScale(1);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return scale;
}

function HexRing({ size, className, holeClassName }: { size: number; className: string; holeClassName: string }) {
  return (
    <div
      className={`hex-clip bg-brand-orange flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <div className={`hex-clip ${holeClassName}`} style={{ width: size - 6, height: size - 6 }} />
    </div>
  );
}

interface Tile {
  cx: number;
  cy: number;
}

export default function HexImage({
  src,
  alt,
  ringHoleClassName = "bg-brand-cream",
}: {
  src: string;
  alt: string;
  ringHoleClassName?: string;
}) {
  const scale = useBreakpointScale();

  const centers: Tile[] = [];
  for (let r = 0; r < ROWS; r++) {
    const offsetX = r % 2 === 1 ? HEX_W / 2 : 0;
    for (let c = 0; c < COLS; c++) {
      centers.push({
        cx: offsetX + c * HEX_W + HEX_W / 2,
        cy: r * (HEX_H * 0.75) + HEX_H / 2,
      });
    }
  }

  const mosaicW = Math.max(...centers.map((t) => t.cx)) + HEX_W / 2;
  const mosaicH = Math.max(...centers.map((t) => t.cy)) + HEX_H / 2;
  const cx0 = mosaicW / 2;
  const cy0 = mosaicH / 2;

  // Trim the grid to a rounded, organic blob silhouette (superellipse) instead of a sharp diamond
  const tiles = centers.filter((t) => {
    const dx = (t.cx - cx0) / (mosaicW / 2);
    const dy = (t.cy - cy0) / (mosaicH / 2);
    return Math.abs(dx) ** 4 + Math.abs(dy) ** 4 <= 1;
  });

  const tileW = HEX_W * INSET;
  const tileH = HEX_H * INSET;
  const boxW = mosaicW + 32;
  const boxH = mosaicH + 32;

  return (
    // Outer box reserves the actual (post-scale) footprint in layout, so this never
    // overflows its flex/grid parent — transform alone wouldn't shrink the layout size.
    <div className="relative shrink-0" style={{ width: boxW * scale, height: boxH * scale }}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: boxW, height: boxH, transform: `scale(${scale})` }}
      >
        <HexRing size={18} className="absolute -top-1 left-4" holeClassName={ringHoleClassName} />
        <HexRing size={12} className="absolute top-14 -left-2" holeClassName={ringHoleClassName} />
        <HexRing size={16} className="absolute -bottom-1 right-6" holeClassName={ringHoleClassName} />
        <HexRing size={10} className="absolute bottom-16 -right-2" holeClassName={ringHoleClassName} />

        <div
          className="absolute"
          style={{ left: 16, top: 16, width: mosaicW, height: mosaicH }}
          role="img"
          aria-label={alt}
        >
          {tiles.map((t, i) => {
            const left = t.cx - tileW / 2;
            const top = t.cy - tileH / 2;
            return (
              <div
                key={i}
                className="hex-clip absolute shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
                style={{
                  left,
                  top,
                  width: tileW,
                  height: tileH,
                  backgroundImage: `url(${src})`,
                  backgroundSize: `${mosaicW}px ${mosaicH}px`,
                  backgroundPosition: `${-left}px ${-top}px`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

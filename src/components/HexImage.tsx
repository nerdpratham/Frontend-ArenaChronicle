const SIZE = 30; // hex circumradius
const HEX_W = Math.sqrt(3) * SIZE;
const HEX_H = SIZE * 2;
const ROWS = 7;
const COLS = 6;
const INSET = 0.93; // shrinks each tile slightly to leave a thin grout line

function HexRing({ size, className }: { size: number; className: string }) {
  return (
    <div
      className={`hex-clip bg-brand-orange flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <div className="hex-clip bg-brand-cream" style={{ width: size - 6, height: size - 6 }} />
    </div>
  );
}

interface Tile {
  cx: number;
  cy: number;
}

export default function HexImage({ src, alt }: { src: string; alt: string }) {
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

  return (
    <div
      className="relative shrink-0 scale-[0.78] sm:scale-95 lg:scale-100 origin-top"
      style={{ width: mosaicW + 32, height: mosaicH + 32 }}
    >
      <HexRing size={18} className="absolute -top-1 left-4" />
      <HexRing size={12} className="absolute top-14 -left-2" />
      <HexRing size={16} className="absolute -bottom-1 right-6" />
      <HexRing size={10} className="absolute bottom-16 -right-2" />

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

        {/* Diagonal green panel bleeding over the top-right corner, like the reference */}
        <div
          className="absolute top-0 right-0 z-10"
          style={{
            width: mosaicW * 0.55,
            height: mosaicH * 0.4,
            background: "var(--color-brand-green)",
            clipPath: "polygon(38% 0%, 100% 0%, 100% 100%, 0% 60%)",
          }}
        />
      </div>
    </div>
  );
}

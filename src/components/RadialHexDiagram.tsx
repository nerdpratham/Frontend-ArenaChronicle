import type { ReactNode } from "react";

export interface RadialNode {
  anchor: { x: number; y: number };
  align: "left" | "right";
  content: ReactNode;
}

export default function RadialHexDiagram({ center, nodes }: { center: ReactNode; nodes: RadialNode[] }) {
  return (
    <div className="relative mx-auto max-w-6xl">
      {/* Desktop radial layout */}
      <div className="hidden lg:block relative min-h-[760px]">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {nodes.map((n, i) => (
            <line
              key={i}
              x1={50}
              y1={50}
              x2={n.anchor.x}
              y2={n.anchor.y}
              stroke="var(--color-brand-orange)"
              strokeWidth="0.15"
              strokeDasharray="1.2 1"
            />
          ))}
        </svg>

        {nodes.map((n, i) => (
          <div
            key={i}
            className="absolute w-72"
            style={
              n.align === "left"
                ? { left: `${n.anchor.x}%`, top: `${n.anchor.y}%`, transform: "translateY(-50%)" }
                : { right: `${100 - n.anchor.x}%`, top: `${n.anchor.y}%`, transform: "translateY(-50%)" }
            }
          >
            {n.content}
          </div>
        ))}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">{center}</div>
      </div>

      {/* Mobile / tablet stacked layout */}
      <div className="lg:hidden flex flex-col items-center gap-10">
        {center}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
          {nodes.map((n, i) => (
            <div key={i}>{n.content}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

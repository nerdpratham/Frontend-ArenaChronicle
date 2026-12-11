import type { ReactNode } from "react";

export interface RadialNode {
  anchor: { x: number; y: number };
  align: "left" | "right";
  content: ReactNode;
}

export default function RadialHexDiagram({ center, nodes }: { center: ReactNode; nodes: RadialNode[] }) {
  return (
    <div className="arena-radial">
      <div className="arena-radial-center" aria-hidden="true">{center}</div>
      <svg aria-hidden="true" className="arena-radial-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {nodes.map(({ anchor, align }) => (
          <line
            key={`${align}-${anchor.y}`}
            x1={50}
            y1={50}
            x2={anchor.x}
            y2={anchor.y}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {nodes.map(({ anchor, align, content }) => (
        <div key={`${align}-${anchor.y}`} className={`arena-radial-node arena-radial-node-${align}`}>
          {content}
        </div>
      ))}
    </div>
  );
}

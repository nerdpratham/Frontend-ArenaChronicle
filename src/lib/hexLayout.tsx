import type { ReactNode } from "react";
import type { RadialNode } from "../components/RadialHexDiagram";

const DEFAULT_ANCHORS: { anchor: { x: number; y: number }; align: "left" | "right" }[] = [
  { anchor: { x: 29, y: 17 }, align: "left" },
  { anchor: { x: 29, y: 50 }, align: "left" },
  { anchor: { x: 29, y: 83 }, align: "left" },
  { anchor: { x: 71, y: 17 }, align: "right" },
  { anchor: { x: 71, y: 50 }, align: "right" },
  { anchor: { x: 71, y: 83 }, align: "right" },
];

export function defaultRadialLayout(nodes: ReactNode[]): RadialNode[] {
  return nodes.slice(0, 6).map((content, i) => ({ ...DEFAULT_ANCHORS[i], content }));
}

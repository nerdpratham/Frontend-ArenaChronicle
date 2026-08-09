import type { ReactNode } from "react";
import type { RadialNode } from "../components/RadialHexDiagram";

const DEFAULT_ANCHORS: { anchor: { x: number; y: number }; align: "left" | "right" }[] = [
  { anchor: { x: 10, y: 10 }, align: "left" },
  { anchor: { x: 4, y: 50 }, align: "left" },
  { anchor: { x: 10, y: 90 }, align: "left" },
  { anchor: { x: 90, y: 10 }, align: "right" },
  { anchor: { x: 96, y: 50 }, align: "right" },
  { anchor: { x: 90, y: 90 }, align: "right" },
];

export function defaultRadialLayout(nodes: ReactNode[]): RadialNode[] {
  return nodes.slice(0, 6).map((content, i) => ({ ...DEFAULT_ANCHORS[i], content }));
}

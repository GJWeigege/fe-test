"use client";

import dynamic from "next/dynamic";
import { PanelBoardSkeleton } from "./PanelBoardSkeleton";

const PanelBoard = dynamic(
  () =>
    import("@/components/PanelBoard").then((m) => ({ default: m.PanelBoard })),
  {
    ssr: false,
    loading: () => <PanelBoardSkeleton />,
  },
);

export const PanelBoardDynamic = () => {
  return <PanelBoard />;
}

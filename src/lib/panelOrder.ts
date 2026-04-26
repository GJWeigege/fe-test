export type PanelId = "map" | "music" | "chat";

export const ALL_PANEL_IDS: PanelId[] = ["map", "music", "chat"];

/**
 * 将“仅已打开面板”的新顺序合并回完整顺序，关闭项的位置保持不变。
 */
export const mergeOrderAfterVisibleReorder = (
  fullOrder: PanelId[],
  open: Record<PanelId, boolean>,
  newVisibleOrder: PanelId[],
): PanelId[] => {
  const result: PanelId[] = [];
  let vi = 0;
  for (const id of fullOrder) {
    if (open[id]) {
      result.push(newVisibleOrder[vi++]);
    } else {
      result.push(id);
    }
  }
  return result;
}

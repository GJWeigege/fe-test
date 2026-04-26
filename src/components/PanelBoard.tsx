"use client";

import { useCallback, useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  defaultDropAnimation,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import {
  type PanelId,
  ALL_PANEL_IDS,
  mergeOrderAfterVisibleReorder,
} from "@/lib/panelOrder";
import { PANEL_META } from "@/lib/panelMeta";
import { PanelDragOverlay } from "./PanelDragOverlay";
import { SortablePanel } from "./SortablePanel";



export const PanelBoard = () => {
  const [order, setOrder] = useState<PanelId[]>(() => [...ALL_PANEL_IDS]);
  const [open, setOpen] = useState<Record<PanelId, boolean>>(
    () => ({ map: true, music: true, chat: true }),
  );
  const [activeId, setActiveId] = useState<PanelId | null>(null);

  const visibleIds = useMemo(
    () => order.filter((id) => open[id]),
    [order, open],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = useCallback((e: DragStartEvent) => {
    setActiveId(e.active.id as PanelId);
  }, []);

  const handleDragEnd = useCallback(
    (e: DragEndEvent) => {
      setActiveId(null);
      const { active, over } = e;
      if (!over || active.id === over.id) return;

      const act = active.id as PanelId;
      const ovr = over.id as PanelId;
      if (!open[act] || !open[ovr]) return;

      const vis = order.filter((id) => open[id]);
      const oldIndex = vis.indexOf(act);
      const newIndex = vis.indexOf(ovr);
      if (oldIndex < 0 || newIndex < 0) return;

      const newVis = arrayMove(vis, oldIndex, newIndex);
      setOrder((prev) =>
        mergeOrderAfterVisibleReorder(prev, open, newVis),
      );
    },
    [order, open],
  );

  const handleDragCancel = useCallback(() => {
    setActiveId(null);
  }, []);

  const closePanel = useCallback((id: PanelId) => {
    setOpen((o) => ({ ...o, [id]: false }));
  }, []);

  const togglePanel = useCallback((id: PanelId) => {
    setOpen((o) => ({ ...o, [id]: !o[id] }));
  }, []);

  const isDraggingAny = activeId != null;

  return (
    <div className="flex h-full min-h-0 w-full flex-1">
      <aside className="flex w-16 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50/80">
        {order.map((id) => {
          const { label, icon: Icon } = PANEL_META[id];
          const isOn = open[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => togglePanel(id)}
              className="flex flex-col items-center gap-0.5 border-b border-zinc-100/80 py-2.5 text-[10px] font-medium text-zinc-800 transition"
              title={isOn ? `Hide ${label}` : `Show ${label}`}
            >
              <Icon
                className={
                  isOn
                    ? "h-6 w-6 text-zinc-900"
                    : "h-6 w-6 text-zinc-300 opacity-50"
                }
                aria-hidden
              />
              <span
                className={isOn ? "text-zinc-800" : "text-zinc-300 opacity-60"}
              >
                {label}
              </span>
            </button>
          );
        })}
      </aside>

      <div className="min-h-0 min-w-0 flex-1 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-gutter:stable]">
        {visibleIds.length === 0 ? (
          <div className="flex h-full min-h-48 items-center justify-center bg-zinc-50/50 p-4 text-sm text-zinc-400">
            左侧打开至少一个模块
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
          >
            <SortableContext
              items={visibleIds}
              strategy={horizontalListSortingStrategy}
            >
              <div className="flex h-full w-full min-w-0 max-lg:w-max max-lg:min-w-full items-stretch">
                {visibleIds.map((id) => (
                  <SortablePanel
                    key={id}
                    id={id}
                    isDraggingAny={isDraggingAny}
                    onRequestClose={closePanel}
                  />
                ))}
              </div>
            </SortableContext>
            <DragOverlay dropAnimation={defaultDropAnimation}>
              {activeId ? <PanelDragOverlay id={activeId} /> : null}
            </DragOverlay>
          </DndContext>
        )}
      </div>
    </div>
  );
}

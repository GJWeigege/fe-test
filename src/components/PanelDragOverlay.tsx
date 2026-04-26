import { PanelId } from "@/lib/panelOrder";
import { PANEL_META } from "@/lib/panelMeta";
import { XMarkIcon } from "@heroicons/react/24/outline";

/** 与 SortablePanel 同宽同结构，供 DragOverlay 使用（松手时 defaultDropAnimation 会落回占位） */
export const PanelDragOverlay = ({ id }: { id: PanelId }) => {
  const { label, icon: Icon } = PANEL_META[id];
  return (
    <div
      className="flex h-full min-h-0 w-full min-w-0 max-lg:min-w-[min(100%,_280px)] flex-col rounded-sm border border-zinc-200 bg-white shadow-lg ring-1 ring-zinc-300/80"
      style={{ touchAction: "none" }}
    >
      <div className="flex shrink-0 cursor-grabbing select-none items-center border-b border-zinc-200 bg-zinc-100/90 px-2 py-2.5">
        <span className="flex-1 text-center text-sm font-medium text-zinc-800">
          {label}
        </span>
        <span
          className="ml-1 p-0.5 text-zinc-400"
          aria-hidden
        >
          <XMarkIcon className="h-5 w-5" />
        </span>
      </div>
      <div className="min-h-0 flex-1 p-2">
        <div className="flex h-24 items-center justify-center rounded border border-dashed border-zinc-200 bg-zinc-50/50 text-zinc-300">
          <Icon className="mr-2 h-8 w-8" />
          具体内容...
        </div>
      </div>
    </div>
  );
};

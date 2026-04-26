import { CSS } from "@dnd-kit/utilities";
import { PanelId } from "@/lib/panelOrder";
import { PANEL_META } from "@/lib/panelMeta";
import { useSortable } from "@dnd-kit/sortable";
import { XMarkIcon } from "@heroicons/react/24/outline";

type SortablePanelProps = {
  id: PanelId;
  isDraggingAny: boolean;
  onRequestClose: (id: PanelId) => void;
};

export const SortablePanel = ({ id, isDraggingAny, onRequestClose }: SortablePanelProps) => {
  const { label, icon: Icon } = PANEL_META[id];
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={[
        "flex h-full min-h-0 min-w-0 max-lg:shrink-0 max-lg:min-w-[min(100%,_280px)] flex-col border-r border-zinc-200 bg-white last:border-r-0 lg:min-w-0 lg:flex-1",
        isDraggingAny && !isDragging && "opacity-90",
        isDragging &&
          "opacity-[0.38] shadow-none ring-0 saturate-50 pointer-events-none",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        ref={setActivatorNodeRef}
        className="flex shrink-0 cursor-grab select-none items-center border-b border-zinc-200 bg-zinc-100/90 px-2 py-2.5 active:cursor-grabbing"
        style={{ touchAction: "none" }}
        {...attributes}
        {...listeners}
      >
        <span className="flex-1 text-center text-sm font-medium text-zinc-800">
          {label}
        </span>
        <button
          type="button"
          aria-label={`Close ${label}`}
          className="ml-1 rounded p-0.5 text-zinc-500 transition hover:bg-zinc-200/80 hover:text-zinc-800"
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onRequestClose(id);
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="min-h-0 flex-1 p-2">
        <div className="flex h-24 items-center justify-center rounded border border-dashed border-zinc-200 bg-zinc-50/50 text-zinc-300">
          <Icon className="h-8 w-8 mr-2" />
          具体内容...
        </div>
      </div>
    </div>
  );
};
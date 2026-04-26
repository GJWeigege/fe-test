
export const PanelBoardSkeleton = () => {
  return (
    <div
      className="flex h-full w-full min-w-0 flex-1 bg-zinc-100"
      role="status"
      aria-label="加载中"
    >
      <span className="sr-only">加载中</span>
      <aside className="flex w-16 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50/80">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-1.5 border-b border-zinc-100/80 py-2.5"
          >
            <div className="h-6 w-6 rounded-full bg-zinc-200/90 animate-pulse" />
            <div className="h-1.5 w-8 rounded bg-zinc-200/90 animate-pulse" />
          </div>
        ))}
      </aside>
      <div className="min-h-0 min-w-0 flex-1 overflow-x-auto overflow-y-hidden [scrollbar-gutter:stable]">
        <div className="flex h-full w-full min-w-0 max-lg:w-max max-lg:min-w-full">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex h-full min-h-0 min-w-0 max-lg:shrink-0 max-lg:min-w-[min(100%,280px)] flex-1 flex-col border-r border-zinc-200 bg-white last:border-r-0 lg:min-w-0"
            >
              <div className="grid h-10 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-zinc-200 bg-zinc-100/90 px-2 py-2.5">
                <span />
                <div className="h-3 w-16 justify-self-center rounded bg-zinc-200/90 animate-pulse" />
                <div className="h-5 w-5 justify-self-end rounded bg-zinc-200/70 animate-pulse" />
              </div>
              <div className="min-h-0 flex-1 p-2">
                <div className="flex h-24 min-h-0 flex-row items-center justify-center gap-2 rounded border border-dashed border-zinc-200/80 bg-zinc-50/80 p-3">
                  <div className="h-8 w-8 rounded-md bg-zinc-200/70 animate-pulse" />
                  <div className="h-2 w-24 max-w-full rounded bg-zinc-200/50 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
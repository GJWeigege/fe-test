import { PanelBoardDynamic } from "@/components/PanelBoardDynamic";

export default function Home() {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden bg-zinc-100 font-sans text-zinc-900">
      <main className="flex h-full min-h-0 w-full min-w-0 flex-1">
        <PanelBoardDynamic />
      </main>
    </div>
  );
}

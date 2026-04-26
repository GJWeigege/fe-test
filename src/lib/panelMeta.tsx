import { ComponentType } from "react";
import { PanelId } from "./panelOrder";
import { ChatBubbleBottomCenterIcon, MapIcon, MusicalNoteIcon } from "@heroicons/react/24/outline";

export const PANEL_META: Record<
  PanelId,
  { label: string; icon: ComponentType<{ className?: string }> }
> = {
  map: { label: "Map", icon: MapIcon },
  music: { label: "Music", icon: MusicalNoteIcon },
  chat: { label: "Chat", icon: ChatBubbleBottomCenterIcon },
};
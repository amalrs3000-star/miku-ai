import {
  IconImage,
  IconLibrary,
  IconOverview,
  IconSettings,
  IconTemplates,
  IconVideo,
} from "../icons.tsx";
import type { ComponentType, SVGProps } from "react";

export interface NavItem {
  to: string;
  label: string;
  end?: boolean;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const navItems: NavItem[] = [
  { to: "/app", label: "Overview", end: true, icon: IconOverview },
  { to: "/app/text-to-video", label: "Text to video", icon: IconVideo },
  { to: "/app/text-to-image", label: "Text to image", icon: IconImage },
  { to: "/app/templates", label: "Templates", icon: IconTemplates },
  { to: "/app/library", label: "Library", icon: IconLibrary },
  { to: "/app/settings", label: "Settings", icon: IconSettings },
];

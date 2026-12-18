import { aclClean } from "./acl-clean";
import { llama } from "./llama";
import { monochromePrint } from "./monochrome-print";
import { natureSoft } from "./nature-soft";
import { neuripsClean } from "./neurips-clean";
import type { PaletteAttribution } from "./palettes/types";
import { paperClean } from "./paper-clean";
import { paperCompact } from "./paper-compact";
import { posterDark } from "./poster-dark";
import { shadcnDark } from "./shadcn-dark";
import { shadcnLight } from "./shadcn-light";

export type JikuThemeTarget = "paper" | "slide" | "web" | "poster";
export type JikuThemeMode = "light" | "dark" | "print";

export interface JikuTheme {
  name: string;
  displayName: string;
  description: string;
  target: JikuThemeTarget;
  mode: JikuThemeMode;
  paletteId?: string;
  paletteAttribution?: PaletteAttribution;
  config: Record<string, unknown>;
}

export const themes = [
  paperClean,
  paperCompact,
  aclClean,
  neuripsClean,
  shadcnLight,
  shadcnDark,
  natureSoft,
  monochromePrint,
  posterDark,
  llama,
] as const;

export function listThemes(): JikuTheme[] {
  return themes.map(cloneTheme);
}

export function getTheme(name: string): JikuTheme {
  const theme = themes.find((candidate) => candidate.name === name);

  if (!theme) {
    throw new Error(`Unknown theme "${name}"`);
  }

  return cloneTheme(theme);
}

function cloneTheme(theme: JikuTheme): JikuTheme {
  return structuredClone(theme);
}

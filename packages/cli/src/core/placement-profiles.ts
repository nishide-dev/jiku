import { JikuError } from "./errors";

type PlacementProfile = Readonly<{ widthMm: number; minFontPt: number }>;

export const DEFAULT_MIN_FONT_PT = 8;

const profiles = {
  "paper-single": { widthMm: 85, minFontPt: DEFAULT_MIN_FONT_PT },
  "paper-double": { widthMm: 180, minFontPt: DEFAULT_MIN_FONT_PT },
} satisfies Record<string, PlacementProfile>;

export function getPlacementProfile(name: string): PlacementProfile {
  if (!Object.hasOwn(profiles, name)) {
    throw new JikuError(
      `Unknown placement profile "${name}". Expected one of: ${Object.keys(profiles).join(", ")}.`,
    );
  }
  return profiles[name as keyof typeof profiles];
}

import { categoryRangeFromPalette } from "./palettes/apply-palette";
import { getPalette } from "./palettes/registry";
import { paperClean } from "./paper-clean";
import type { JikuTheme } from "./registry";

const palette = getPalette("sumi-llama");
const text = "#1C2B33";
const slate = "#344854";

export const llama: JikuTheme = {
  ...paperClean,
  name: "llama",
  displayName: "Llama",
  description: "Sumi Diagram's Llama palette: blue accents, slate text, and pale grids.",
  paletteId: palette.id,
  paletteAttribution: palette.attribution,
  config: {
    ...paperClean.config,
    axis: {
      ...(paperClean.config.axis as object),
      domainColor: slate,
      gridColor: "#E6EAEE",
      gridOpacity: 1,
      labelColor: text,
      titleColor: text,
      tickColor: "#657585",
    },
    legend: { ...(paperClean.config.legend as object), labelColor: text, titleColor: text },
    title: { color: text, subtitleColor: text },
    mark: { color: "#3880F3" },
    range: { category: categoryRangeFromPalette(palette.id) },
  },
};

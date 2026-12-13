import { paperClean } from "./paper-clean";
import type { JikuTheme } from "./registry";

export const paperCompact: JikuTheme = {
  ...paperClean,
  name: "paper-compact",
  displayName: "Paper Compact",
  description: "Paper Clean with tighter canvas, panel, and guide spacing.",
  config: {
    ...paperClean.config,
    padding: 2,
    concat: { spacing: 10 },
    facet: { spacing: 10 },
    axis: { ...(paperClean.config.axis as object), titlePadding: 5, labelPadding: 3 },
    legend: { ...(paperClean.config.legend as object), offset: 8 },
    title: { offset: 6 },
  },
};

export const themeComparisonSpec = "examples/theme-samples/comparison.vl.json";

export const publicationFigures = [
  { name: "training-curve", spec: "examples/training-curve/figure.jiku.yaml" },
  {
    name: "training-curve-error-band",
    spec: "examples/training-curve/gallery-uncertainty.vl.json",
    theme: "paper-compact",
    placement: "paper-single",
  },
  {
    name: "ablation-bar",
    spec: "examples/ablation-bar/gallery.vl.json",
    theme: "paper-clean",
    placement: "paper-single",
  },
  {
    name: "pareto-frontier",
    spec: "examples/pareto-frontier/chart.vl.json",
    theme: "paper-clean",
    placement: "paper-single",
  },
  {
    name: "multipanel-paper-figure",
    spec: "examples/multipanel-paper-figure/chart.vl.json",
    theme: "paper-compact",
    placement: "paper-double",
  },
] as const;

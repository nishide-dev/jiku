import { carbonCategorical } from "./carbon-categorical";
import { catppuccinLatte } from "./catppuccin-latte";
import { catppuccinMocha } from "./catppuccin-mocha";
import { ftLineWeb } from "./ft-line-web";
import { sumiLlama } from "./sumi-llama";
import type { JikuPalette } from "./types";

const palettes = [
  carbonCategorical,
  ftLineWeb,
  catppuccinLatte,
  catppuccinMocha,
  sumiLlama,
] as const;

export function listPalettes(): JikuPalette[] {
  return palettes.map(clonePalette);
}

export function getPalette(id: string): JikuPalette {
  const palette = palettes.find((candidate) => candidate.id === id);
  if (!palette) {
    throw new Error(`Unknown palette "${id}"`);
  }
  return clonePalette(palette);
}

function clonePalette(palette: JikuPalette): JikuPalette {
  return structuredClone(palette);
}

import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { listThemes } from "../packages/themes/src/index.ts";
import { publicationFigures } from "./gallery-cases";

const GALLERY = "docs/assets/gallery";

describe("readme gallery assets", () => {
  test("theme PNGs exist for every built-in theme", () => {
    for (const theme of listThemes()) {
      expect(existsSync(`${GALLERY}/themes/${theme.name}.png`)).toBe(true);
    }
  });

  test("example PNGs exist", () => {
    for (const { name } of publicationFigures) {
      expect(existsSync(`${GALLERY}/examples/${name}.png`)).toBe(true);
    }
  });
});

import { type JikuTheme, resolveThemeRef } from "@jiku/themes";
import { JikuError } from "./errors";

export async function getCliTheme(ref: string, options?: { cwd?: string }): Promise<JikuTheme> {
  try {
    return await resolveThemeRef(ref, options);
  } catch (error) {
    if (error instanceof Error) {
      throw new JikuError(error.message);
    }

    throw error;
  }
}

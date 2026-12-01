export class JikuError extends Error {
  readonly exitCode: number;

  constructor(message: string, exitCode = 1) {
    super(message);
    this.name = "JikuError";
    this.exitCode = exitCode;
  }
}

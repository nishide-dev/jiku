# Narayan Fig. 3 — 85 mm dogfood case

Replotted from [Tables 5–6, p. 22](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=22) of Narayan et al., *Minions: Collaboration Between On-device and Cloud Language Models*, ICML 2025. Compare to [Fig. 3, p. 4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=4).

**Caption:** Llama-3.2-3B extraction accuracy as context length (left, 512 tokens per chunk) or the number of subtasks (right) increases. The panels use independent accuracy ranges; compare slopes only in conjunction with their tick values.

![Replotted context and subtask accuracy](revised.svg)

From the repository root, with Jiku installed from `main` at `b203198` (compiled CLI reports `0.3.0`):

```sh
d=research/60-figure-dogfood/narayan-fig3
jiku infer "$d/chunks.csv" --chart line --x chunks --y accuracy --title 'Context length' --width 160 --height 135 --spec-out "$d/chunks.vl.json"
jiku infer "$d/subtasks.csv" --chart line --x subtasks --y accuracy --title 'Task complexity' --width 160 --height 135 --spec-out "$d/subtasks.vl.json"
jiku template multipanel --panel "$d/chunks.vl.json:a:Context length" --panel "$d/subtasks.vl.json:b:Task complexity" --layout hconcat --spec-out "$d/baseline.vl.json"
for version in baseline revised; do
  jiku lint "$d/$version.vl.json" --rendered --theme paper-clean --width-mm 85 --json
  jiku render "$d/$version.vl.json" --theme paper-clean --out "$d/$version.svg"
done
python3 "$d/verify.py"
```

The first-pass CLI output produced a 5.75 pt rendered-lint warning, four missing axis-title warnings, and one static `size-missing` warning. `revised.vl.json` adds point marks, explicit scales and tick lists, descriptive titles, and a compact layout. The revised rendering has no rendered warnings; the static `size-missing` warning persists because `hconcat` dimensions are specified on the children. The coordinate check matches all nine table entries to the actual SVG point positions. In the left panel the 64–128 gap is exactly twice the 32–64 gap, and the exported SVG's smallest text is 9.19 pt at 85 mm.

Workflow gap: the CLI first pass needed manual specification edits for the point marks, panel-specific axes and typography. Rendered lint and the SVG export can also estimate different figure widths because they use different runtime font metrics; the SVG-size assertion records the actual placed artifact as an additional check. This case is ready for the independent review in #60.

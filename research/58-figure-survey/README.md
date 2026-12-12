# Paper figure survey (#58)

Status: complete for the fixed 20-paper sample. All 20 papers contain at least
one qualifying figure; 67 of 86 numbered main-text figures qualify (AISTATS
32/43; ICML 35/47). The final report supersedes the pilot for counts, harmonized
coding, and prioritization. The sampling and coding protocol remains below.

Final synthesis: [ML 論文 図版調査 (Japanese)](../../reports/ML%20論文%20図版調査.md).
Figure-level audit notes (with published PDF page links, exclusions, and data checks):
[AISTATS A](../../research_notes/ML%20論文%20図版調査/aistats-a.md),
[AISTATS B](../../research_notes/ML%20論文%20図版調査/aistats-b.md),
[ICML A](../../research_notes/ML%20論文%20図版調査/icml-a.md),
[ICML B](../../research_notes/ML%20論文%20図版調査/icml-b.md), and
[ICML C](../../research_notes/ML%20論文%20図版調査/icml-c.md).

## Sample

Use the 2025 main proceedings of [AISTATS (PMLR 258)](https://proceedings.mlr.press/v258/)
and [ICML (PMLR 267)](https://proceedings.mlr.press/v267/). The conferences took
place in May and July 2025, respectively. Within each volume, retain unique
paper abstract links (`abs`, with path `/v<VOLUME>/<id>.html`) in the order they
appear on the volume page. Take the ten zero-based entries
`floor((i + 0.5) * N / 10)` for `i = 0…9`. This gives equal coverage of both
venues, not a sample weighted by venue size.

| AISTATS (583 entries) | ICML (3,330 entries) |
| --- | --- |
| [fu25a](https://proceedings.mlr.press/v258/fu25a.html) | [bisht25a](https://proceedings.mlr.press/v267/bisht25a.html) |
| [tokmak25a](https://proceedings.mlr.press/v258/tokmak25a.html) | [deng25a](https://proceedings.mlr.press/v267/deng25a.html) |
| [chen25c](https://proceedings.mlr.press/v258/chen25c.html) | [gupta25d](https://proceedings.mlr.press/v267/gupta25d.html) |
| [roques25a](https://proceedings.mlr.press/v258/roques25a.html) | [kenyon-dean25a](https://proceedings.mlr.press/v267/kenyon-dean25a.html) |
| [roy25b](https://proceedings.mlr.press/v258/roy25b.html) | [lin25a](https://proceedings.mlr.press/v267/lin25a.html) |
| [luu25a](https://proceedings.mlr.press/v258/luu25a.html) | [narayan25a](https://proceedings.mlr.press/v267/narayan25a.html) |
| [jimenez25a](https://proceedings.mlr.press/v258/jimenez25a.html) | [shen25i](https://proceedings.mlr.press/v267/shen25i.html) |
| [labonte25a](https://proceedings.mlr.press/v258/labonte25a.html) | [wang25ak](https://proceedings.mlr.press/v267/wang25ak.html) |
| [erginbas25a](https://proceedings.mlr.press/v258/erginbas25a.html) | [yang25o](https://proceedings.mlr.press/v267/yang25o.html) |
| [micheli25a](https://proceedings.mlr.press/v258/micheli25a.html) | [zhong25f](https://proceedings.mlr.press/v267/zhong25f.html) |

## Coding rules

- Include numbered main-text figures containing at least one panel that plots
  numeric data or a quantitatively scaled function. Exclude tables, conceptual
  diagrams, unscaled sketches, photographs and supplement-only figures. Log
  exclusions and keep papers with zero qualifying figures in the paper count.
- Record paper ID, printed figure ID, PDF page, and plot types. Count each
  figure once per plot type or feature present, even if multiple panels qualify.
- Code direct series labels, shared legends (one key governs multiple panels),
  repeated legends, uncertainty intervals/bands, insets, log scales, and dual
  axes. Distinguish log scaling from a linear axis showing logged values. Use
  `unknown` when an axis or feature cannot be read; report feature-specific
  denominators if any observations are unknown.
- Track data availability by figure: exact open values (link and license),
  reconstructable from a published table (table ID and matching series), or
  synthetic stand-in needed after checking. Mark unchecked availability as
  `unverified`. A software or dataset link alone does not prove that the plotted
  results are available. Store links and observations only.
- Report counts over qualifying figures, coverage out of 20 papers, and counts
  by venue. Use frequency plus the gap in existing tooling to choose the next
  two recipes and two diagnostics; cite representative figure IDs.

## Historical pilot (superseded): `fu25a`, figures 3–6

[Fu et al., *Choice is what matters after Attention*](https://proceedings.mlr.press/v258/fu25a.html),
[published PDF](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=6).

| Figure | PDF page | Plot | Design features | Data status |
| --- | --- | --- | --- | --- |
| 3 | 6 | Categorical dot plot, two panels | Repeated method legends | Unverified |
| 4 | 6 | Categorical dot plot, two panels | Repeated method legends | Unverified |
| 5 | 6 | Categorical dot plot, two panels | Repeated method legends | Unverified |
| 6 | 7 | Line plot with markers, two panels | Repeated metric legends; dual y axes | Unverified |

No direct series labels, uncertainty intervals, insets, or log axes were observed
in those four figures. Figures 1 and 2 are excluded: an unscaled sampling
illustration and an unscaled value-function sketch, respectively. This pilot shows
why repeated legends need their own category: a key drawn in both panels is
different from one shared key. Figure 6's adjacent Table 4 covers a different
comparison, so it is not evidence that the grid-search values are available.

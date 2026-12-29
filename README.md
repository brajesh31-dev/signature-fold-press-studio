# Signature Fold Press Studio

![Original folded booklet artwork](site/art/cover.svg)

Five independent canonical pages form a fictional editorial print practice, with original abstract vector covers and an interactive page-order table. The illustrative booklet model computes actual imposed pairs and compares ordinary sequential numerical order. There is no professional printing or production workflow, actual printing control, commercial service or proprietary artwork.

## Table of contents
- [Home](site/index.html)
- [Edition archive](site/work.html)
- [Imposition bench](site/bench.html)
- [Method](site/method.html)
- [Privacy and limits](site/privacy.html)
- [Model](docs/MODEL.md), [Design](docs/DESIGN.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md)
- [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

## Native bench

| Setting | Actual state |
| --- | --- |
| Draft count | 4,8,12,16,20,24. Apply commits the count. |
| Sheet | 1…N/4, clamps when count shrinks |
| Side | Front or back; Flip changes side |
| Sequential pair | 1…N/2; independent index |
| Locate page | 1…N, exact sheet, side and left/right position |
| History | Up to 32 applied count transitions; identical Apply is a no-op |

For zero-based sheet i and N pages, front=[N−2i,1+2i], back=[2+2i,N−1−2i]. The left/right notation is a fixed display convention, not advice about physical duplex orientation. Reading-order mode shows [1,2],[3,4],…; this is a sequential comparison and not an actual facing-page convention. Sheet count is N/4. Every page occurs precisely once across all sheets and sides. The UI displays actual paired page numbers, separate original abstract CSS motifs, inverse location and full register. The archive’s four- and twenty-four-page links initialize corresponding examples; default12. Undo restores the last count, retaining or clamping independent viewing indexes. Reset restores the opening count and default viewing state.

```text
  native draft count → Apply → count history
                           ↓
          all imposed sheet pairs and inverse
            ↓                   ↓
 selected sheet + side    all-page register
            ↓                   ↓
  two real numbered panels  location receipt
            ↑
    alternative sequential comparison
```

Serve site through a static server with JS module MIME types. Run Node24 `npm test`. Prepared hosted fixtures use pinned Playwright and existing Chrome. No runtime packages or network services. Independent finite checks cover all 84 valid page placements over six counts,42 invalid locations,241 normalization inputs,36 pairwise count transitions and exact bounded history. [Hosted browser verification and Pages deployment](https://github.com/brajesh31-dev/signature-fold-press-studio/actions/runs/52456730348) and [CodeQL](https://github.com/brajesh31-dev/signature-fold-press-studio/actions/runs/52456730389) passed on 29 December 2026. Independent live use of the [studio and imposition bench](https://brajesh31-dev.github.io/signature-fold-press-studio/) verified the page-order and inverse lookup, draft Apply, sequential comparison, Undo, Reset and actual archive links. See [verification](docs/TESTING.md). This source preview makes no separate distribution license, release, package, or print guarantee.

## Code scanning coverage clarification

The final earlier [CodeQL run](https://github.com/brajesh31-dev/signature-fold-press-studio/actions/runs/52457273229) completed, but its JavaScript extraction log reported 1 of 1 files scanned while the source tree held four JavaScript files. The earlier result therefore does not establish whole-source coverage. The documented [CodeQL 2.24 extractor setting](https://codeql.github.com/docs/codeql-overview/codeql-changelog/codeql-cli-2.24.0/) and formatting-only source/test changes request analysis of all JavaScript files without altering model behavior or weakening tests. Coverage was subsequently verified on 29 December 2026: [CodeQL run 52462422464](https://github.com/brajesh31-dev/signature-fold-press-studio/actions/runs/52462422464) completed successfully at `2c90f20fe931e36ed357e6550553e30b8aaeac57`. Its actual log reported 4 of 4 JavaScript files and 2 of 2 Actions files scanned and results uploaded. The [Pages and browser test run](https://github.com/brajesh31-dev/signature-fold-press-studio/actions/runs/52462422461) also passed at that commit. GitHub's code-scanning list showed zero open alerts after the expanded scan; this is point-in-time evidence, not a security guarantee.

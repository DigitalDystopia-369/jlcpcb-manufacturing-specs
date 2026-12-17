# jlcpcb-manufacturing-specs

Typed JLCPCB manufacturing tolerances for `tscircuit` and `circuit-json`.

This package exports reusable tolerance maps keyed by `PcbBoard` constraint
fields so board rules can be applied consistently in code.

The properties of JLCPCB are referenced from:
https://jlcpcb.com/capabilities/pcb-capabilities

## Install

Install directly from GitHub with Bun:

```bash
bun add github:tscircuit/jlcpcb-manufacturing-specs
```

## Exports

- `jlcMinTolerances`: minimum manufacturing tolerances
- `jlcPreferredTolerances`: more conservative preferred tolerances
- `JlcToleranceMap`: partial map of `PcbBoard` tolerance keys to numeric values
- `jlcPanelRules`: panelization rules (mouse bites, breakaway tabs, board spacing, tooling edges)
- `jlcBgaRules`: BGA pad requirements in millimeters
- `jlcFlexRules`: flex PCB stiffener surcharge thresholds

## Usage

```ts
import {
  jlcMinTolerances,
  jlcPreferredTolerances,
  type JlcToleranceMap,
} from "@tscircuit/jlcpcb-manufacturing-specs"

const boardRules: JlcToleranceMap = {
  ...jlcPreferredTolerances,
  min_trace_width: jlcMinTolerances.min_trace_width,
}
```

Use `jlcMinTolerances` when you need the manufacturing floor, and
`jlcPreferredTolerances` when you want safer defaults for new board designs.

## BGA pads

JLCPCB manufacturing feedback specifies a minimum BGA pad width of **0.25 mm**.
For circular BGA pads, this is the pad diameter. BGA pads smaller than 0.25 mm
in the design files do not meet this requirement.

```ts
import { jlcBgaRules } from "@tscircuit/jlcpcb-manufacturing-specs"

const minBgaPadWidth = jlcBgaRules.min_bga_pad_width // 0.25 mm
```

## Flex PCB stiffeners

A JLCPCB manufacturing supplement notice states:

> When the stiffener area is over 90% of the FPC dimension or independent
> stiffeners no less than 4 pcs per board, there will be an extra cost.

`jlcFlexRules` records the two alternative surcharge triggers:

- Stiffener area divided by FPC area is **greater than 0.9 (90%)**.
- There are **at least 4 independent stiffeners per board**.

Either condition is sufficient. Exactly 90% coverage does not trigger the area
condition; exactly 4 independent stiffeners does trigger the count condition.
These are surcharge thresholds, not manufacturing limits.

Use `max_stiffener_area_ratio_before_surcharge` for the area limit and
`min_independent_stiffeners_per_board_for_surcharge` for the piece count:

```ts
import { jlcFlexRules } from "@tscircuit/jlcpcb-manufacturing-specs"

const stiffenerAreaRatio = 0.85 // Stiffeners cover 85% of the FPC area.
const independentStiffenersPerBoard = 4 // Four separate stiffener pieces.
const hasStiffenerSurcharge =
  stiffenerAreaRatio > jlcFlexRules.max_stiffener_area_ratio_before_surcharge ||
  independentStiffenersPerBoard >=
    jlcFlexRules.min_independent_stiffeners_per_board_for_surcharge
// true: the piece count triggers the surcharge even with only 85% coverage.
```

The notice does not specify the stiffener surcharge amount. Its `$0.00` order
header does not establish a fixed surcharge. Duty or VAT is mentioned separately,
without an amount or rate.

## Soldermask over copper

Each covered preset declares `soldermask: jlcMask`. Its first and last
layers are soldermask. Select copper by `layer_type` instead of position.
Nominal board thickness is unchanged. Presets without a mask entry leave it unknown.

The [JLCPCB impedance calculator](https://jlcpcb.com/help/article/user-guide-to-the-jlcpcb-impedance-calculator)
uses 0.01524 mm (0.6 mil) above copper and relative permittivity 3.8.
These are calculator values. The planar stack omits the thicker mask
between traces. Loss, test frequency and copper roughness remain unspecified.

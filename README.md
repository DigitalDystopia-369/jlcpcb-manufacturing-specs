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

## Stackup simulation estimates

Each preset includes soldermask on both faces. Select copper by `layer_type`
instead of position. Nominal board thickness is unchanged.

The [JLCPCB impedance calculator](https://jlcpcb.com/help/article/user-guide-to-the-jlcpcb-impedance-calculator)
uses 0.01524 mm (0.6 mil) of mask above copper and relative permittivity 3.8.
The planar model omits the thicker mask between traces.

For preliminary simulations, all presets assume a 1 GHz reference frequency,
a loss tangent of 0.015 for cores and prepregs and 0.025 for soldermask,
and 0.0014 mm RMS copper roughness. These are estimates shared across
constructions. Verify them against the actual materials before relying on
predicted losses.

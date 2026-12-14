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

## Soldermask over copper

`getJlcStackupLayers(stackup)` adds two surface layers to the derived stack for 4, 6 and 8 layer NP-155F constructions. Two-layer and S1000-2M stacks retain their catalog layers. The guide does not distinguish Economy and Standard service tiers. The model uses the
[JLCPCB impedance calculator](https://jlcpcb.com/help/article/user-guide-to-the-jlcpcb-impedance-calculator)
reference values for a planar mask above traces, 0.6 mil (0.01524 mm)
and relative permittivity 3.8. The calculator uses 1.2 mil between traces.
The export is separate from the nominal stack thickness and layer order.
These are calculator assumptions. The guide gives no mask loss tangent,
test frequency or RMS copper roughness. Those remain unspecified.

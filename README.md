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

## Soldermask over copper

Each covered preset declares `soldermask: jlcMask`. Its first and last
layers are soldermask. Select copper by `layer_type` instead of position.
Nominal board thickness is unchanged. Presets without a mask entry leave it unknown.

The [JLCPCB impedance calculator](https://jlcpcb.com/help/article/user-guide-to-the-jlcpcb-impedance-calculator)
uses 0.01524 mm (0.6 mil) above copper and relative permittivity 3.8.
These are calculator values. The planar stack omits the thicker mask
between traces. Loss, test frequency and copper roughness remain unspecified.

## Signal integrity simulations

Pass `simulation` to `getJlcStackup` to model a board at one frequency.
Supply values from your material data or simulation assumptions.

```ts
const stackup = getJlcStackup({
  num_layers: 2,
  thickness: 1.6,
  simulation: {
    frequency_hz: frequencyHz,
    laminate_loss_tangent: laminateLoss,
    soldermask_loss_tangent: maskLoss,
    rms_surface_roughness: copperRoughnessMm,
  },
})
```

The model uses the preset's permittivities at the supplied frequency,
one loss tangent for all cores and prepregs, and one RMS roughness in
millimetres for all copper layers. If the preset omits soldermask, the
model uses the calculator values above on both faces. These assumptions
apply only to the returned copy. Omitting `simulation` preserves the catalog data.

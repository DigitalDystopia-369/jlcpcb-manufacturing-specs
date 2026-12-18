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

The presets use 1 GHz as a common modeling frequency. The original layer
thicknesses and permittivities are unchanged. The estimates below describe
the material families in the catalog. Confirm the actual foil, ink and
laminate with the fabricator before relying on predicted losses.

| Property                | Estimate  | Basis                                                                                                                                                                                                                                                                                             |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NP-155F loss tangent    | 0.015     | Midpoint of 0.014–0.016 for the [NP-155FR sample](https://rs.jlcpcb.com/static/file/nan-ya-np-155f-datasheet.pdf#page=1), used as a proxy for this family.                                                                                                                                        |
| S1000-2M loss tangent   | 0.018     | [Shengyi's JLCPCB-hosted sheet](https://rs.jlcpcb.com/static/file/s1000-2m-tg170-datasheet.pdf#page=1) gives this typical value for a 1.6 mm specimen with eight plies of 7628. The [older US sheet](https://www.shengyi-usa.com/wp-content/uploads/2017/05/Shengyi-S1000-2M-DS.pdf) gives 0.016. |
| Soldermask loss tangent | 0.025     | [Rogers' typical value](https://www.rogerscorp.com/blog/2020/finding-the-right-solder-mask-for-rfmicrowave-pcbs) for liquid photoimageable mask. The ink formulation is unknown.                                                                                                                  |
| Copper RMS roughness    | 0.0014 mm | Midpoint of [JLCPCB's 1.0–1.8 µm Rq range](https://jlcpcb.com/blog/reduce-insertion-loss-pcb) assuming standard electrodeposited foil.                                                                                                                                                            |

The signal integrity pipeline requires a single laminate loss tangent per
board. Each prepreg uses its board's core estimate. Actual loss varies with
weave and resin content. The calculator's general layer-count assumptions
do not override the material named in a preset.

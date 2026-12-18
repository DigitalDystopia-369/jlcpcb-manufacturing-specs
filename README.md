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

## Stackup simulation estimates

Each preset includes soldermask on both faces. Select copper by `layer_type`
instead of position. Nominal board thickness is unchanged.

The [JLCPCB impedance calculator](https://jlcpcb.com/help/article/user-guide-to-the-jlcpcb-impedance-calculator)
uses 0.01524 mm (0.6 mil) of mask above copper and relative permittivity 3.8.
The planar model omits the thicker mask between traces.

The presets use 1 GHz as a common modeling frequency. The 1 GHz row preserves the
JLCPCB design permittivity. Layer thicknesses are unchanged. The estimates below describe
the material families in the catalog. Confirm the actual foil, ink and
laminate with the fabricator before relying on predicted losses.

| Property                | Estimate  | Basis                                                                                                                                                                                                                                                                                             |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NP-155F loss tangent    | 0.015     | Midpoint of 0.014–0.016 for the [NP-155FR sample](https://rs.jlcpcb.com/static/file/nan-ya-np-155f-datasheet.pdf#page=1), used as a proxy for this family.                                                                                                                                        |
| S1000-2M loss tangent   | 0.018     | [Shengyi's JLCPCB-hosted sheet](https://rs.jlcpcb.com/static/file/s1000-2m-tg170-datasheet.pdf#page=1) gives this typical value for a 1.6 mm specimen with eight plies of 7628. The [older US sheet](https://www.shengyi-usa.com/wp-content/uploads/2017/05/Shengyi-S1000-2M-DS.pdf) gives 0.016. |
| Soldermask loss tangent | 0.025     | [Rogers' typical value](https://www.rogerscorp.com/blog/2020/finding-the-right-solder-mask-for-rfmicrowave-pcbs) for liquid photoimageable mask. The ink formulation is unknown.                                                                                                                  |
| Copper RMS roughness    | 0.0014 mm | Midpoint of [JLCPCB's 1.0–1.8 µm Rq range](https://jlcpcb.com/blog/reduce-insertion-loss-pcb) assuming standard electrodeposited foil.                                                                                                                                                            |

### Prepreg loss by construction

Each preset lists the material, thickness in mm, Dk and Df at 1 GHz.
For example, `prepreg("1080 RC67%", 0.0764, 3.91, 0.019)` sets both
the standalone values and the 1 GHz row. Additional measurements appear
on the same layer as `at(frequency_hz, Dk, Df)`.

- For S1000-2M boards, [Shengyi S1000-2MB, page 2](https://www.syst.com.cn/uploadfiles/2025/04/20250422134757930.pdf#page=2)
  supplies SPDR reference values at 1, 3, 5 and 10 GHz for 2116 RC57%,
  2313 RC58% and 7628 RC50%. Nominal sheet thickness may differ from
  pressed thickness. Cores and mask still limit the shared frequency to 1 GHz.
- For NP-155F boards, [Technolam NP-155FB, page 6](https://www.eurocircuits.com/content/uploads/2024/05/NP-155FTL_NP-155FR_NP-155FB.pdf#page=6)
  gives 1 GHz Df of 0.019 for 1080MR RC67% and 0.018 for 7628MR RC49%.
  These are proxies. [JLCPCB's table](https://rs.jlcpcb.com/static/image/blog/pcb/nan-ya-plastics-np-155f.png)
  matches the glass numbers and resin contents but does not confirm the MR
  grades. Only the loss estimate comes from Technolam.

Cores and other prepregs retain the family estimates above. A board may
contain several loss tangents. Consumers must preserve the physical layer
order when selecting the common frequency.

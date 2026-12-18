import type { LayerRef, PcbStackupLayer } from "circuit-json"

type DielectricLayer = Extract<PcbStackupLayer, { layer_type: "dielectric" }>

export interface JlcStackup {
  name: string
  num_layers: number
  thickness: number
  material: "fr4"
  /** Copper thickness of plated hole and via barrel walls in mm. */
  plated_hole_copper_thickness: number
  layers: PcbStackupLayer[]
}

/** JLCPCB's average hole plating thickness is 18 µm (Drilling): https://jlcpcb.com/capabilities/pcb-capabilities */
const JLC_PLATED_HOLE_COPPER_THICKNESS = 0.018

// JLCPCB calculator, above copper (0.6 mil). https://jlcpcb.com/help/article/user-guide-to-the-jlcpcb-impedance-calculator
export const jlcMask = {
  layer_type: "soldermask",
  thickness: 0.01524,
  relative_permittivity: 3.8,
  // Estimated soldermask loss at 1 GHz.
  dielectric_characteristics: [{ frequency_hz: 1e9, loss_tangent: 0.025 }],
} satisfies Extract<PcbStackupLayer, { layer_type: "soldermask" }>

const prepregRelativePermittivity = {
  "106 RC72%": 3.92,
  "1080 RC67%": 3.91,
  "2116 RC54%": 4.16,
  "2116 RC57%": 4.29,
  "2313 RC58%": 4.27,
  "3313 RC57%": 4.1,
  "7628 RC49%": 4.4,
  "7628 RC50%": 4.46,
}

export type JlcPrepregName = keyof typeof prepregRelativePermittivity

// Core and unmatched prepreg estimates at 1 GHz (see README).
const laminateLoss = { "NP-155F": 0.015, "S1000-2M": 0.018 }

// Technolam NP-155FB, p. 6. MR grades are proxies matched by glass and resin content.
const nanYaPrepregLoss: Partial<Record<JlcPrepregName, number>> = {
  "1080 RC67%": 0.019,
  "7628 RC49%": 0.018,
}

// Shengyi S1000-2MB, CN-LU-2303-S06 p. 2. Each row is [GHz, Dk, Df].
type Sample = [ghz: number, dk: number, df: number]
type Samples = [[1, number, number], ...Sample[]]
const shengyiPrepreg: Partial<Record<JlcPrepregName, Samples>> = {
  "2116 RC57%": [
    [1, 4.29, 0.018],
    [3, 4.24, 0.019],
    [5, 4.19, 0.02],
    [10, 4.14, 0.021],
  ],
  "2313 RC58%": [
    [1, 4.27, 0.018],
    [3, 4.22, 0.019],
    [5, 4.17, 0.02],
    [10, 4.12, 0.021],
  ],
  "7628 RC50%": [
    [1, 4.46, 0.017],
    [3, 4.44, 0.018],
    [5, 4.39, 0.019],
    [10, 4.34, 0.02],
  ],
}

function dielectricProperties(samples: Samples) {
  const [, relative_permittivity, loss_tangent] = samples[0]
  return {
    relative_permittivity,
    loss_tangent,
    dielectric_characteristics: samples.map(
      ([ghz, relative_permittivity, loss_tangent]) => ({
        frequency_hz: ghz * 1e9,
        relative_permittivity,
        loss_tangent,
      }),
    ),
  }
}

export function prepreg(
  material_name: JlcPrepregName,
  thickness: number,
  laminate: keyof typeof laminateLoss = "NP-155F",
): DielectricLayer {
  const dk = prepregRelativePermittivity[material_name]
  const samples: Samples =
    laminate === "S1000-2M"
      ? (shengyiPrepreg[material_name] ?? [[1, dk, laminateLoss[laminate]]])
      : [[1, dk, nanYaPrepregLoss[material_name] ?? laminateLoss[laminate]]]
  return {
    layer_type: "dielectric",
    dielectric_type: "prepreg",
    material_name,
    thickness,
    ...dielectricProperties(samples),
  }
}

export function core(
  thickness: number,
  relative_permittivity: number,
  laminate: keyof typeof laminateLoss = "NP-155F",
): DielectricLayer {
  return {
    layer_type: "dielectric",
    dielectric_type: "core",
    material_name: `${laminate} core`,
    thickness,
    ...dielectricProperties([
      [1, relative_permittivity, laminateLoss[laminate]],
    ]),
  }
}

function getCopperLayerName(index: number, num_layers: number): LayerRef {
  if (index === 0) return "top"
  if (index === num_layers - 1) return "bottom"
  return `inner${index}` as LayerRef
}

export function createJlcStackup({
  name,
  thickness,
  dielectrics,
  soldermask,
  outer_copper_thickness = 0.035,
}: {
  name: string
  thickness: number
  dielectrics: Array<DielectricLayer | DielectricLayer[]>
  soldermask?: Extract<PcbStackupLayer, { layer_type: "soldermask" }>
  outer_copper_thickness?: number
}): JlcStackup {
  const num_layers = dielectrics.length + 1
  const layers: PcbStackupLayer[] = []

  if (soldermask) layers.push({ ...soldermask })
  for (let index = 0; index < num_layers; index++) {
    const isOuterLayer = index === 0 || index === num_layers - 1
    layers.push({
      layer_type: "copper",
      layer: getCopperLayerName(index, num_layers),
      thickness: isOuterLayer ? outer_copper_thickness : 0.0152,
      electrical_conductivity_s_per_m: 5.8e7,
      rms_surface_roughness: 0.0014, // Estimated RMS roughness in mm.
    })

    const dielectric = dielectrics[index]
    if (dielectric) layers.push(...[dielectric].flat())
  }

  if (soldermask) layers.push({ ...soldermask })

  return {
    name,
    num_layers,
    thickness,
    material: "fr4",
    plated_hole_copper_thickness: JLC_PLATED_HOLE_COPPER_THICKNESS,
    layers,
  }
}

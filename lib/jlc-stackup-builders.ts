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

export function at(
  frequency_hz: number,
  relative_permittivity: number,
  loss_tangent: number,
) {
  return { frequency_hz, relative_permittivity, loss_tangent }
}

/** Each preset gives thickness in mm, then Dk and Df at 1 GHz. */
export function prepreg(
  material_name: string,
  thickness: number,
  relative_permittivity: number,
  loss_tangent: number,
  ...additional: ReturnType<typeof at>[]
): DielectricLayer {
  return {
    layer_type: "dielectric",
    dielectric_type: "prepreg",
    material_name,
    thickness,
    relative_permittivity,
    loss_tangent,
    dielectric_characteristics: [
      at(1e9, relative_permittivity, loss_tangent),
      ...additional,
    ],
  }
}

export function core(
  material_name: string,
  thickness: number,
  relative_permittivity: number,
  loss_tangent: number,
): DielectricLayer {
  return {
    layer_type: "dielectric",
    dielectric_type: "core",
    material_name,
    thickness,
    relative_permittivity,
    loss_tangent,
    dielectric_characteristics: [at(1e9, relative_permittivity, loss_tangent)],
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

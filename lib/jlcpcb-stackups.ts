import type { PcbBoard } from "circuit-json"
import { type JlcStackup, jlcMask } from "./jlc-stackup-builders"
import * as twoLayerStackups from "./stackups/jlc-2-layer-stackups"
import * as fourLayerStackups from "./stackups/jlc-4-layer-stackups"
import * as sixLayerStackups from "./stackups/jlc-6-layer-stackups"
import * as eightLayerStackups from "./stackups/jlc-8-layer-stackups"

export type { JlcStackup } from "./jlc-stackup-builders"
export * from "./stackups/jlc-2-layer-stackups"
export * from "./stackups/jlc-4-layer-stackups"
export * from "./stackups/jlc-6-layer-stackups"
export * from "./stackups/jlc-8-layer-stackups"

export const jlcStackups: JlcStackup[] = [
  ...new Set([
    fourLayerStackups.jlc04161h3313Stackup,
    fourLayerStackups.jlc04061h2116Stackup,
    fourLayerStackups.jlc04081h7628Stackup,
    fourLayerStackups.jlc04101h7628Stackup,
    fourLayerStackups.jlc04121h7628Stackup,
    fourLayerStackups.jlc04201h7628Stackup,
    fourLayerStackups.jlc04251h2116Stackup,
    sixLayerStackups.jlc06061h3313Stackup,
    sixLayerStackups.jlc06081h2116Stackup,
    sixLayerStackups.jlc06101h3313Stackup,
    sixLayerStackups.jlc06121h3313Stackup,
    sixLayerStackups.jlc06161h3313Stackup,
    sixLayerStackups.jlc06181h7628Stackup,
    sixLayerStackups.jlc06201h3313Stackup,
    eightLayerStackups.jlc08081h1080Stackup,
    eightLayerStackups.jlc08101h3313Stackup,
    eightLayerStackups.jlc08121h3313Stackup,
    eightLayerStackups.jlc08161h2116Stackup,
    eightLayerStackups.jlc08201h7628Stackup,
    eightLayerStackups.jlc08301h7628Stackup,
    ...Object.values(twoLayerStackups),
    ...Object.values(fourLayerStackups),
    ...Object.values(sixLayerStackups),
    ...Object.values(eightLayerStackups),
  ]),
]

export interface JlcBoardConstruction {
  num_layers: number
  thickness: number
  material?: PcbBoard["material"]
  /** Caller-supplied assumptions for a single-frequency simulation. */
  simulation?: {
    frequency_hz: number
    laminate_loss_tangent: number
    soldermask_loss_tangent: number
    /** RMS copper surface roughness in mm. */
    rms_surface_roughness: number
  }
}

export function getJlcStackup({
  num_layers,
  thickness,
  material = "fr4",
  simulation,
}: JlcBoardConstruction): JlcStackup | undefined {
  const preset = jlcStackups.find(
    (stackup) =>
      stackup.num_layers === num_layers &&
      stackup.thickness === thickness &&
      stackup.material === material,
  )
  if (!preset || !simulation) return preset

  const {
    frequency_hz,
    laminate_loss_tangent,
    soldermask_loss_tangent,
    rms_surface_roughness,
  } = simulation
  const layers = preset.layers.some(
    (layer) => layer.layer_type === "soldermask",
  )
    ? preset.layers
    : [jlcMask, ...preset.layers, jlcMask]

  return {
    ...preset,
    layers: layers.map((layer) => {
      if (layer.layer_type === "copper")
        return { ...layer, rms_surface_roughness }
      if (layer.layer_type === "dielectric") {
        return {
          ...layer,
          dielectric_properties_frequency_hz: frequency_hz,
          loss_tangent: laminate_loss_tangent,
        }
      }
      return {
        ...layer,
        dielectric_characteristics: [
          { frequency_hz, loss_tangent: soldermask_loss_tangent },
        ],
      }
    }),
  }
}

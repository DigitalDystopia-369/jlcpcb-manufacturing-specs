import { expect, test } from "bun:test"
import { getJlcStackup } from "../index"

test("simulation adds material properties without changing shared presets", () => {
  // Synthetic inputs, not JLCPCB specifications.
  const simulation = {
    frequency_hz: 1e9,
    laminate_loss_tangent: 0.02,
    soldermask_loss_tangent: 0.025,
    rms_surface_roughness: 0.001,
  }
  for (const num_layers of [2, 4, 6, 8]) {
    const board = { num_layers, thickness: 1.6 }
    const original = structuredClone(getJlcStackup(board))
    const { layers } = getJlcStackup({ ...board, simulation })!
    expect(getJlcStackup(board)).toEqual(original)
    const masks = layers.filter((layer) => layer.layer_type === "soldermask")
    expect(masks).toHaveLength(2)
    expect(layers[0]).toBe(masks[0])
    expect(layers.at(-1)).toBe(masks[1])
    for (const layer of masks) {
      expect(layer.dielectric_characteristics).toEqual([
        { frequency_hz: 1e9, loss_tangent: 0.025 },
      ])
    }
    for (const layer of layers) {
      if (layer.layer_type === "copper")
        expect(layer.rms_surface_roughness).toBe(0.001)
      if (layer.layer_type === "dielectric") {
        expect(layer.dielectric_properties_frequency_hz).toBe(1e9)
        expect(layer.loss_tangent).toBe(0.02)
      }
    }
  }
})

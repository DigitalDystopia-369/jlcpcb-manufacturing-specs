import { expect, test } from "bun:test"
import { jlcStackups } from "../index"

test("each preset includes soldermask on both faces", () => {
  for (const { name, layers } of jlcStackups) {
    expect(layers[0], name).toEqual({
      layer_type: "soldermask",
      thickness: 0.01524,
      relative_permittivity: 3.8,
      dielectric_characteristics: [{ frequency_hz: 1e9, loss_tangent: 0.025 }],
    })
    expect(layers.at(-1), name).toEqual(layers[0])
    expect(
      layers.filter((layer) => layer.layer_type === "soldermask"),
      name,
    ).toHaveLength(2)
  }
})

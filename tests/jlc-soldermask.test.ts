import { expect, test } from "bun:test"
import {
  getJlcStackupLayers,
  jlc04161h3313Stackup,
  jlcStackups,
} from "../index"

test("only calculator constructions derive mask over both copper surfaces", () => {
  const stack = jlc04161h3313Stackup
  const layers = getJlcStackupLayers(stack)
  expect(layers[0]).toEqual({
    layer_type: "soldermask",
    thickness: 0.6 * 0.0254,
    relative_permittivity: 3.8,
  })
  expect(layers.at(-1)).toEqual(layers[0])
  expect(layers.slice(1, -1)).toEqual(stack.layers)
  expect(stack.layers).toHaveLength(7)
  for (const other of jlcStackups) {
    if (
      other.num_layers === 2 ||
      other.layers.some(
        (layer) =>
          layer.layer_type === "dielectric" &&
          layer.material_name === "S1000-2M core",
      )
    ) {
      expect(getJlcStackupLayers(other)).toEqual(other.layers)
    }
  }
})

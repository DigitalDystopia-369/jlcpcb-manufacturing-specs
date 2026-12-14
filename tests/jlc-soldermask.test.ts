import { expect, test } from "bun:test"
import {
  jlc0204Stackup,
  jlc04161h3313Stackup,
  jlc06081h2313Stackup,
} from "../index"

test("only presets declaring soldermask include the two surface layers", () => {
  const { layers } = jlc04161h3313Stackup
  expect(layers).toHaveLength(9)
  expect(layers[0]).toEqual({
    layer_type: "soldermask",
    thickness: 0.01524,
    relative_permittivity: 3.8,
  })
  expect(layers.at(-1)).toEqual(layers[0])
  for (const stack of [jlc0204Stackup, jlc06081h2313Stackup]) {
    expect(
      stack.layers.some((layer) => layer.layer_type === "soldermask"),
    ).toBe(false)
  }
})

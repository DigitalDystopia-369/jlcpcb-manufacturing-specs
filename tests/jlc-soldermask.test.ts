import { expect, test } from "bun:test"
import { jlcSoldermaskOverCopper, jlcStackups } from "../index"

test("calculator mask over copper stays separate from the nominal laminate stack", () => {
  expect(jlcSoldermaskOverCopper.thickness).toBeCloseTo(0.01524, 10)
  expect(jlcSoldermaskOverCopper.relative_permittivity).toBe(3.8)
  expect(jlcSoldermaskOverCopper).not.toHaveProperty("loss_tangent")
  for (const stack of jlcStackups) {
    expect(stack.layers[0]?.layer_type).toBe("copper")
    expect(stack.layers.at(-1)?.layer_type).toBe("copper")
  }
})

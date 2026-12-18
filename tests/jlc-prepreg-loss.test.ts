import { expect, test } from "bun:test"
import { jlcStackups } from "../index"

test("prepreg losses follow glass style, resin content and laminate family", () => {
  const dielectrics = (name: string) =>
    jlcStackups
      .find((s) => s.name === name)!
      .layers.filter((l) => l.layer_type === "dielectric")
  const six = dielectrics("JLC06161H-2116")
  expect(six.map((l) => l.loss_tangent)).toEqual([
    0.018, 0.018, 0.018, 0.017, 0.017, 0.018, 0.018, 0.018,
  ])
  expect(
    six[3]!.dielectric_characteristics?.map((r) => [
      r.frequency_hz,
      r.relative_permittivity,
      r.loss_tangent,
    ]),
  ).toEqual([
    [1e9, 4.46, 0.017],
    [3e9, 4.44, 0.018],
    [5e9, 4.39, 0.019],
    [10e9, 4.34, 0.02],
  ])
  // The same 7628 RC50% glass is also used with NP-155F.
  expect(
    dielectrics("JLC08321H-7628").find((l) => l.material_name === "7628 RC50%")
      ?.loss_tangent,
  ).toBe(0.015)
  expect(dielectrics("JLC04061H-1080")[0]).toMatchObject({
    relative_permittivity: 3.91,
    loss_tangent: 0.019,
  })
  expect(dielectrics("JLC04161H-7628")[0]).toMatchObject({
    relative_permittivity: 4.4,
    loss_tangent: 0.018,
  })
})

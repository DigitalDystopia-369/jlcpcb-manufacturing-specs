import { expect, test } from "bun:test"
import type { LayerRef } from "circuit-json"
import { jlcStackups } from "../index"

test("stackups have ordered copper layers and positive physical properties", () => {
  const copperNames: Record<number, LayerRef[]> = {
    2: ["top", "bottom"],
    4: ["top", "inner1", "inner2", "bottom"],
    6: ["top", "inner1", "inner2", "inner3", "inner4", "bottom"],
    8: [
      "top",
      "inner1",
      "inner2",
      "inner3",
      "inner4",
      "inner5",
      "inner6",
      "bottom",
    ],
  }

  for (const stackup of jlcStackups) {
    expect(stackup.material, stackup.name).toBe("fr4")
    expect(Number.isFinite(stackup.thickness), stackup.name).toBe(true)
    expect(stackup.thickness, stackup.name).toBeGreaterThan(0)
    const copperLayers = stackup.layers.filter(
      (layer) => layer.layer_type === "copper",
    )
    expect(
      copperLayers.map(({ layer }) => layer),
      stackup.name,
    ).toEqual(copperNames[stackup.num_layers]!)
    const laminate = stackup.layers.filter(
      (layer) => layer.layer_type !== "soldermask",
    )
    expect(laminate[0]?.layer_type, stackup.name).toBe("copper")
    expect(laminate.at(-1)?.layer_type, stackup.name).toBe("copper")

    const usesS1000 = stackup.layers.some(
      (layer) =>
        layer.layer_type === "dielectric" &&
        layer.material_name === "S1000-2M core",
    )
    for (const [index, layer] of stackup.layers.entries()) {
      const location = `${stackup.name}, physical layer ${index + 1}`
      expect(Number.isFinite(layer.thickness), location).toBe(true)
      expect(layer.thickness, location).toBeGreaterThan(0)
      if (layer.layer_type === "copper" && layer.layer !== "top") {
        expect(stackup.layers[index - 1]?.layer_type, location).toBe(
          "dielectric",
        )
      }
      if (layer.layer_type === "copper") {
        expect(layer.rms_surface_roughness, location).toBe(0.0014)
      }
      if (layer.layer_type === "dielectric") {
        expect(layer.dielectric_characteristics, location).toEqual([
          {
            frequency_hz: 1e9,
            relative_permittivity: layer.relative_permittivity,
            loss_tangent: layer.loss_tangent,
          },
        ])
        expect(layer.loss_tangent, location).toBe(usesS1000 ? 0.018 : 0.015)
        expect(Number.isFinite(layer.relative_permittivity), location).toBe(
          true,
        )
        expect(layer.relative_permittivity, location).toBeGreaterThan(0)
      }
    }
  }
})

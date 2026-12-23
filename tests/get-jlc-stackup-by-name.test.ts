import { expect, test } from "bun:test"
import { getJlcStackup, getJlcStackupByName, jlcStackups } from "../index"

test("getJlcStackupByName resolves every catalog preset by its exact name", () => {
  for (const preset of jlcStackups) {
    expect(getJlcStackupByName(preset.name), preset.name).toBe(preset)
  }
})

test("getJlcStackupByName reaches presets shadowed by identical lookup keys", () => {
  const shadowed = jlcStackups.filter(
    (preset) =>
      getJlcStackup({
        num_layers: preset.num_layers,
        thickness: preset.thickness,
        material: preset.material,
      }) !== preset,
  )

  expect(shadowed.length).toBeGreaterThan(0)
  for (const preset of shadowed) {
    expect(getJlcStackupByName(preset.name), preset.name).toBe(preset)
  }
})

test("getJlcStackupByName returns undefined for unknown names", () => {
  expect(getJlcStackupByName("JLC-NONEXISTENT-STACKUP")).toBeUndefined()
  expect(getJlcStackupByName("")).toBeUndefined()
})

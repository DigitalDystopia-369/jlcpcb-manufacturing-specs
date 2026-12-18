import { core, createJlcStackup, jlcMask } from "../jlc-stackup-builders"

export const jlc0204Stackup = createJlcStackup({
  name: "JLC0204",
  soldermask: jlcMask,
  thickness: 0.4,
  outer_copper_thickness: 0.03,
  dielectrics: [core("NP-155F core", 0.4, 4.36, 0.015)],
})

export const jlc0206Stackup = createJlcStackup({
  name: "JLC0206",
  soldermask: jlcMask,
  thickness: 0.6,
  outer_copper_thickness: 0.03,
  dielectrics: [core("NP-155F core", 0.5, 4.48, 0.015)],
})

export const jlc0210Stackup = createJlcStackup({
  name: "JLC0210",
  soldermask: jlcMask,
  thickness: 1,
  outer_copper_thickness: 0.03,
  dielectrics: [core("NP-155F core", 0.83, 4.55, 0.015)],
})

export const jlc0212Stackup = createJlcStackup({
  name: "JLC0212",
  soldermask: jlcMask,
  thickness: 1.2,
  outer_copper_thickness: 0.03,
  dielectrics: [core("NP-155F core", 1.03, 4.38, 0.015)],
})

export const jlc0216Stackup = createJlcStackup({
  name: "JLC0216",
  soldermask: jlcMask,
  thickness: 1.6,
  outer_copper_thickness: 0.03,
  dielectrics: [core("NP-155F core", 1.43, 4.42, 0.015)],
})

import {
  core,
  createJlcStackup,
  jlcMask,
  prepreg,
} from "../jlc-stackup-builders"

export const jlc04041h3313Stackup = createJlcStackup({
  name: "JLC04041H-3313",
  soldermask: jlcMask,
  thickness: 0.4,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994),
    core(0.1, 4.36),
    prepreg("3313 RC57%", 0.0994),
  ],
})

export const jlc04061h1080Stackup = createJlcStackup({
  name: "JLC04061H-1080",
  soldermask: jlcMask,
  thickness: 0.6,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764),
    core(0.35, 4.36),
    prepreg("1080 RC67%", 0.0764),
  ],
})

export const jlc04061h2116Stackup = createJlcStackup({
  name: "JLC04061H-2116",
  soldermask: jlcMask,
  thickness: 0.6,
  dielectrics: [
    prepreg("2116 RC54%", 0.1164),
    core(0.25, 4.23),
    prepreg("2116 RC54%", 0.1164),
  ],
})

export const jlc04061h3313Stackup = createJlcStackup({
  name: "JLC04061H-3313",
  soldermask: jlcMask,
  thickness: 0.6,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994),
    core(0.3, 4.41),
    prepreg("3313 RC57%", 0.0994),
  ],
})

export const jlc04061h7628Stackup = createJlcStackup({
  name: "JLC04061H-7628",
  soldermask: jlcMask,
  thickness: 0.6,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104),
    core(0.075, 3.99),
    prepreg("7628 RC49%", 0.2104),
  ],
})

export const jlc04081h1080Stackup = createJlcStackup({
  name: "JLC04081H-1080",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764),
    core(0.55, 4.41),
    prepreg("1080 RC67%", 0.0764),
  ],
})

export const jlc04081h2116Stackup = createJlcStackup({
  name: "JLC04081H-2116",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    [prepreg("2116 RC54%", 0.124), prepreg("2116 RC54%", 0.1164)],
    core(0.2, 4.36),
    [prepreg("2116 RC54%", 0.1164), prepreg("2116 RC54%", 0.124)],
  ],
})

export const jlc04081h3313Stackup = createJlcStackup({
  name: "JLC04081H-3313",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994),
    core(0.5, 4.48),
    prepreg("3313 RC57%", 0.0994),
  ],
})

export const jlc04081h7628Stackup = createJlcStackup({
  name: "JLC04081H-7628",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104),
    core(0.25, 4.23),
    prepreg("7628 RC49%", 0.2104),
  ],
})

export const jlc04101h1080Stackup = createJlcStackup({
  name: "JLC04101H-1080",
  soldermask: jlcMask,
  thickness: 1,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764),
    core(0.7, 4.53),
    prepreg("1080 RC67%", 0.0764),
  ],
})

export const jlc04101h2116Stackup = createJlcStackup({
  name: "JLC04101H-2116",
  soldermask: jlcMask,
  thickness: 1,
  dielectrics: [
    [prepreg("2116 RC54%", 0.124), prepreg("2116 RC54%", 0.1164)],
    core(0.4, 4.36),
    [prepreg("2116 RC54%", 0.1164), prepreg("2116 RC54%", 0.124)],
  ],
})

export const jlc04101h3313Stackup = createJlcStackup({
  name: "JLC04101H-3313",
  soldermask: jlcMask,
  thickness: 1,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994),
    core(0.7, 4.53),
    prepreg("3313 RC57%", 0.0994),
  ],
})

export const jlc04101h7628Stackup = createJlcStackup({
  name: "JLC04101H-7628",
  soldermask: jlcMask,
  thickness: 1,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104),
    core(0.5, 4.48),
    prepreg("7628 RC49%", 0.2104),
  ],
})

export const jlc04121h1080Stackup = createJlcStackup({
  name: "JLC04121H-1080",
  soldermask: jlcMask,
  thickness: 1.2,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764),
    core(0.865, 4.55),
    prepreg("1080 RC67%", 0.0764),
  ],
})

export const jlc04121h3313Stackup = createJlcStackup({
  name: "JLC04121H-3313",
  soldermask: jlcMask,
  thickness: 1.2,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994),
    core(0.865, 4.55),
    prepreg("3313 RC57%", 0.0994),
  ],
})

export const jlc04121h7628Stackup = createJlcStackup({
  name: "JLC04121H-7628",
  soldermask: jlcMask,
  thickness: 1.2,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104),
    core(0.6, 4.36),
    prepreg("7628 RC49%", 0.2104),
  ],
})

export const jlc04161h1080Stackup = createJlcStackup({
  name: "JLC04161H-1080",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764),
    core(1.265, 4.42),
    prepreg("1080 RC67%", 0.0764),
  ],
})

export const jlc04161h2116Stackup = createJlcStackup({
  name: "JLC04161H-2116",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    prepreg("2116 RC54%", 0.1164),
    core(1.265, 4.42),
    prepreg("2116 RC54%", 0.1164),
  ],
})

export const jlc04161h3313Stackup = createJlcStackup({
  name: "JLC04161H-3313",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994),
    core(1.265, 4.42),
    prepreg("3313 RC57%", 0.0994),
  ],
})

export const jlc04161h7628Stackup = createJlcStackup({
  name: "JLC04161H-7628",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104),
    core(1.065, 4.38),
    prepreg("7628 RC49%", 0.2104),
  ],
})

export const jlc04181h7628Stackup = createJlcStackup({
  name: "JLC04181H-7628",
  soldermask: jlcMask,
  thickness: 1.8,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104),
    core(1.265, 4.42),
    prepreg("7628 RC49%", 0.2104),
  ],
})

export const jlc04201h1080Stackup = createJlcStackup({
  name: "JLC04201H-1080",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764),
    core(1.665, 4.53),
    prepreg("1080 RC67%", 0.0764),
  ],
})

export const jlc04201h2116Stackup = createJlcStackup({
  name: "JLC04201H-2116",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    [
      prepreg("2116 RC54%", 0.124),
      prepreg("2116 RC54%", 0.124),
      prepreg("2116 RC54%", 0.1164),
    ],
    core(1.165, 4.42),
    [
      prepreg("2116 RC54%", 0.1164),
      prepreg("2116 RC54%", 0.124),
      prepreg("2116 RC54%", 0.124),
    ],
  ],
})

export const jlc04201h3313Stackup = createJlcStackup({
  name: "JLC04201H-3313",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994),
    core(1.665, 4.53),
    prepreg("3313 RC57%", 0.0994),
  ],
})

export const jlc04201h7628Stackup = createJlcStackup({
  name: "JLC04201H-7628",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104),
    core(1.465, 4.42),
    prepreg("7628 RC49%", 0.2104),
  ],
})

export const jlc04251h2116Stackup = createJlcStackup({
  name: "JLC04251H-2116",
  soldermask: jlcMask,
  thickness: 2.5,
  dielectrics: [
    [
      prepreg("2116 RC54%", 0.124),
      prepreg("7628 RC49%", 0.218),
      prepreg("2116 RC54%", 0.1164),
    ],
    core(1.465, 4.42),
    [
      prepreg("2116 RC54%", 0.1164),
      prepreg("7628 RC49%", 0.218),
      prepreg("2116 RC54%", 0.124),
    ],
  ],
})

export const jlc04251h7628Stackup = createJlcStackup({
  name: "JLC04251H-7628",
  soldermask: jlcMask,
  thickness: 2.5,
  dielectrics: [
    [prepreg("7628 RC49%", 0.218), prepreg("2116 RC54%", 0.1164)],
    core(1.665, 4.53),
    [prepreg("2116 RC54%", 0.1164), prepreg("7628 RC49%", 0.218)],
  ],
})

export const jlc04301h7628Stackup = createJlcStackup({
  name: "JLC04301H-7628",
  soldermask: jlcMask,
  thickness: 3,
  dielectrics: [
    [
      prepreg("7628 RC49%", 0.218),
      prepreg("7628 RC49%", 0.218),
      prepreg("7628 RC49%", 0.2104),
    ],
    core(1.665, 4.53),
    [
      prepreg("7628 RC49%", 0.2104),
      prepreg("7628 RC49%", 0.218),
      prepreg("7628 RC49%", 0.218),
    ],
  ],
})

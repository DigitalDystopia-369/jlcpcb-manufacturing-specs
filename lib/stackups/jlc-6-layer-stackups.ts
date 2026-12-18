import {
  at,
  core,
  createJlcStackup,
  jlcMask,
  prepreg,
} from "../jlc-stackup-builders"

export const jlc06061h1080Stackup = createJlcStackup({
  name: "JLC06061H-1080",
  soldermask: jlcMask,
  thickness: 0.6,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    core("NP-155F core", 0.1, 4.36, 0.015),
    prepreg("2116 RC54%", 0.1088, 4.16, 0.015),
    core("NP-155F core", 0.1, 4.36, 0.015),
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
  ],
})

export const jlc06061h3313Stackup = createJlcStackup({
  name: "JLC06061H-3313",
  soldermask: jlcMask,
  thickness: 0.6,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
    core("NP-155F core", 0.075, 3.99, 0.015),
    prepreg("3313 RC57%", 0.0918, 4.1, 0.015),
    core("NP-155F core", 0.075, 3.99, 0.015),
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
  ],
})

export const jlc06081h1080Stackup = createJlcStackup({
  name: "JLC06081H-1080",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    core("NP-155F core", 0.13, 4.17, 0.015),
    [
      prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
      prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
    ],
    core("NP-155F core", 0.13, 4.17, 0.015),
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
  ],
})

export const jlc06081h2116Stackup = createJlcStackup({
  name: "JLC06081H-2116",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
    core("NP-155F core", 0.13, 4.17, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.13, 4.17, 0.015),
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
  ],
})

export const jlc06081h2313Stackup = createJlcStackup({
  name: "JLC06081H-2313",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    prepreg(
      "2313 RC58%",
      0.0964,
      4.27,
      0.018,
      at(3e9, 4.22, 0.019),
      at(5e9, 4.17, 0.02),
      at(10e9, 4.12, 0.021),
    ),
    core("S1000-2M core", 0.15, 4.35, 0.018),
    [
      prepreg(
        "2313 RC58%",
        0.0964,
        4.27,
        0.018,
        at(3e9, 4.22, 0.019),
        at(5e9, 4.17, 0.02),
        at(10e9, 4.12, 0.021),
      ),
      prepreg(
        "2313 RC58%",
        0.0964,
        4.27,
        0.018,
        at(3e9, 4.22, 0.019),
        at(5e9, 4.17, 0.02),
        at(10e9, 4.12, 0.021),
      ),
    ],
    core("S1000-2M core", 0.15, 4.35, 0.018),
    prepreg(
      "2313 RC58%",
      0.0964,
      4.27,
      0.018,
      at(3e9, 4.22, 0.019),
      at(5e9, 4.17, 0.02),
      at(10e9, 4.12, 0.021),
    ),
  ],
})

export const jlc06081h7628Stackup = createJlcStackup({
  name: "JLC06081H-7628",
  soldermask: jlcMask,
  thickness: 0.8,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    core("NP-155F core", 0.075, 3.99, 0.015),
    prepreg("2116 RC54%", 0.1088, 4.16, 0.015),
    core("NP-155F core", 0.075, 3.99, 0.015),
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
  ],
})

export const jlc06101h1080Stackup = createJlcStackup({
  name: "JLC06101H-1080",
  soldermask: jlcMask,
  thickness: 1,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    core("NP-155F core", 0.15, 4.36, 0.015),
    [
      prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
      prepreg("7628 RC49%", 0.218, 4.4, 0.018),
      prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    ],
    core("NP-155F core", 0.15, 4.36, 0.015),
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
  ],
})

export const jlc06101h3313Stackup = createJlcStackup({
  name: "JLC06101H-3313",
  soldermask: jlcMask,
  thickness: 1,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
    core("NP-155F core", 0.25, 4.23, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.25, 4.23, 0.015),
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
  ],
})

export const jlc06101h7628Stackup = createJlcStackup({
  name: "JLC06101H-7628",
  soldermask: jlcMask,
  thickness: 1,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    core("NP-155F core", 0.1, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.1, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
  ],
})

export const jlc06121h1080Stackup = createJlcStackup({
  name: "JLC06121H-1080",
  soldermask: jlcMask,
  thickness: 1.2,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    core("NP-155F core", 0.35, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.35, 4.36, 0.015),
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
  ],
})

export const jlc06121h3313Stackup = createJlcStackup({
  name: "JLC06121H-3313",
  soldermask: jlcMask,
  thickness: 1.2,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
    core("NP-155F core", 0.35, 4.36, 0.015),
    prepreg("2116 RC54%", 0.1088, 4.16, 0.015),
    core("NP-155F core", 0.35, 4.36, 0.015),
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
  ],
})

export const jlc06121h7628Stackup = createJlcStackup({
  name: "JLC06121H-7628",
  soldermask: jlcMask,
  thickness: 1.2,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    core("NP-155F core", 0.2, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.2, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
  ],
})

export const jlc06161h1080Stackup = createJlcStackup({
  name: "JLC06161H-1080",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    core("NP-155F core", 0.55, 4.41, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.55, 4.41, 0.015),
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
  ],
})

export const jlc06161h2116Stackup = createJlcStackup({
  name: "JLC06161H-2116",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    [
      prepreg(
        "2116 RC57%",
        0.127,
        4.29,
        0.018,
        at(3e9, 4.24, 0.019),
        at(5e9, 4.19, 0.02),
        at(10e9, 4.14, 0.021),
      ),
      prepreg(
        "2313 RC58%",
        0.0964,
        4.27,
        0.018,
        at(3e9, 4.22, 0.019),
        at(5e9, 4.17, 0.02),
        at(10e9, 4.12, 0.021),
      ),
    ],
    core("S1000-2M core", 0.3, 4.56, 0.018),
    [
      prepreg(
        "7628 RC50%",
        0.2084,
        4.46,
        0.017,
        at(3e9, 4.44, 0.018),
        at(5e9, 4.39, 0.019),
        at(10e9, 4.34, 0.02),
      ),
      prepreg(
        "7628 RC50%",
        0.2084,
        4.46,
        0.017,
        at(3e9, 4.44, 0.018),
        at(5e9, 4.39, 0.019),
        at(10e9, 4.34, 0.02),
      ),
    ],
    core("S1000-2M core", 0.3, 4.56, 0.018),
    [
      prepreg(
        "2313 RC58%",
        0.0964,
        4.27,
        0.018,
        at(3e9, 4.22, 0.019),
        at(5e9, 4.17, 0.02),
        at(10e9, 4.12, 0.021),
      ),
      prepreg(
        "2116 RC57%",
        0.127,
        4.29,
        0.018,
        at(3e9, 4.24, 0.019),
        at(5e9, 4.19, 0.02),
        at(10e9, 4.14, 0.021),
      ),
    ],
  ],
})

export const jlc06161h3313Stackup = createJlcStackup({
  name: "JLC06161H-3313",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
    core("NP-155F core", 0.55, 4.41, 0.015),
    prepreg("2116 RC54%", 0.1088, 4.16, 0.015),
    core("NP-155F core", 0.55, 4.41, 0.015),
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
  ],
})

export const jlc06161h7628Stackup = createJlcStackup({
  name: "JLC06161H-7628",
  soldermask: jlcMask,
  thickness: 1.6,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    core("NP-155F core", 0.4, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.4, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
  ],
})

export const jlc06181h3313Stackup = createJlcStackup({
  name: "JLC06181H-3313",
  soldermask: jlcMask,
  thickness: 1.8,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
    core("NP-155F core", 0.5, 4.48, 0.015),
    [
      prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
      prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    ],
    core("NP-155F core", 0.5, 4.48, 0.015),
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
  ],
})

export const jlc06181h7628Stackup = createJlcStackup({
  name: "JLC06181H-7628",
  soldermask: jlcMask,
  thickness: 1.8,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    core("NP-155F core", 0.5, 4.48, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.5, 4.48, 0.015),
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
  ],
})

export const jlc06201h1080Stackup = createJlcStackup({
  name: "JLC06201H-1080",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    core("NP-155F core", 0.7, 4.53, 0.015),
    [
      prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
      prepreg("7628 RC49%", 0.218, 4.4, 0.018),
      prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    ],
    core("NP-155F core", 0.7, 4.53, 0.015),
    prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
  ],
})

export const jlc06201h2116Stackup = createJlcStackup({
  name: "JLC06201H-2116",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
    core("NP-155F core", 0.13, 4.17, 0.015),
    [
      prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
      prepreg("1080 RC67%", 0.084, 3.91, 0.019),
      core("NP-155F core", 1.065, 4.48, 0.015),
      prepreg("1080 RC67%", 0.084, 3.91, 0.019),
      prepreg("1080 RC67%", 0.0764, 3.91, 0.019),
    ],
    core("NP-155F core", 0.13, 4.17, 0.015),
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
  ],
})

export const jlc06201h3313Stackup = createJlcStackup({
  name: "JLC06201H-3313",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
    core("NP-155F core", 0.7, 4.53, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.7, 4.53, 0.015),
    prepreg("3313 RC57%", 0.0994, 4.1, 0.015),
  ],
})

export const jlc06201h7628Stackup = createJlcStackup({
  name: "JLC06201H-7628",
  soldermask: jlcMask,
  thickness: 2,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    core("NP-155F core", 0.6, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 0.6, 4.36, 0.015),
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
  ],
})

export const jlc06301h2116Stackup = createJlcStackup({
  name: "JLC06301H-2116",
  soldermask: jlcMask,
  thickness: 3,
  dielectrics: [
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
    core("NP-155F core", 1.265, 4.42, 0.015),
    prepreg("2116 RC54%", 0.1088, 4.16, 0.015),
    core("NP-155F core", 1.265, 4.42, 0.015),
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
  ],
})

export const jlc06301h7628Stackup = createJlcStackup({
  name: "JLC06301H-7628",
  soldermask: jlcMask,
  thickness: 3,
  dielectrics: [
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
    core("NP-155F core", 1.065, 4.38, 0.015),
    [
      prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
      prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
    ],
    core("NP-155F core", 1.065, 4.38, 0.015),
    prepreg("7628 RC49%", 0.2104, 4.4, 0.018),
  ],
})

export const jlc06351h2116Stackup = createJlcStackup({
  name: "JLC06351H-2116",
  soldermask: jlcMask,
  thickness: 3.5,
  dielectrics: [
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
    core("NP-155F core", 1.465, 4.42, 0.015),
    prepreg("7628 RC49%", 0.2028, 4.4, 0.018),
    core("NP-155F core", 1.465, 4.42, 0.015),
    prepreg("2116 RC54%", 0.1164, 4.16, 0.015),
  ],
})

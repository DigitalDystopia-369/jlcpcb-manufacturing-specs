/** JLCPCB BGA pad requirements in mm, from manufacturing feedback. */
export interface JlcBgaRules {
  /** Minimum BGA pad width; for a circular pad, this is its diameter. */
  min_bga_pad_width: number
}

export const jlcBgaRules: JlcBgaRules = {
  min_bga_pad_width: 0.25,
}

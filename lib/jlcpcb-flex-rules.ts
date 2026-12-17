/** JLCPCB flex PCB rules from a manufacturing supplement notice. */
export interface JlcFlexRules {
  /**
   * Extra cost applies when stiffener area / FPC area exceeds this ratio,
   * OR the independent stiffener count reaches the threshold below.
   * Equality at this area ratio does not trigger the surcharge.
   */
  stiffener_surcharge_area_ratio_threshold: number
  /** Independent stiffeners per board at or above which extra cost applies. */
  stiffener_surcharge_min_independent_stiffeners_per_board: number
}

export const jlcFlexRules: JlcFlexRules = {
  stiffener_surcharge_area_ratio_threshold: 0.9,
  stiffener_surcharge_min_independent_stiffeners_per_board: 4,
}

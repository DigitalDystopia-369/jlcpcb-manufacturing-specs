/**
 * JLCPCB flex PCB rules from a manufacturing supplement notice.
 * Either the area or piece-count condition is sufficient for a surcharge.
 */
export interface JlcFlexRules {
  /**
   * Largest stiffener area / FPC area ratio before the area surcharge applies.
   * A ratio of 0.9 means 90% coverage; only ratios above 0.9 trigger this rule.
   */
  max_stiffener_area_ratio_before_surcharge: number
  /**
   * Smallest number of separate stiffener pieces on one board that triggers
   * the surcharge, regardless of their area. Four pieces trigger this rule.
   */
  min_independent_stiffeners_per_board_for_surcharge: number
}

export const jlcFlexRules: JlcFlexRules = {
  max_stiffener_area_ratio_before_surcharge: 0.9,
  min_independent_stiffeners_per_board_for_surcharge: 4,
}

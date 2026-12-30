// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'angry-face': 'health',
  'tearful-eye': 'health',
  'mended-heart': 'health',
  'cupped-heart': 'health',
  'green-ribbon': 'health',
  'anchor-grounding': 'health',
  'emotion-wheel': 'health',
  'safety-plan-card': 'health',
  'feelings-chart': 'health',
  'affirmation-cards': 'health',
}

export const recipes: Record<string, Recipe> = {
  'angry-face': (p) => [
    round(12, 12, 9, p),
    path('M7 8L10 9.5'),
    path('M17 8L14 9.5'),
    dot(9, 12),
    dot(15, 12),
    path('M8.5 16.5c2-2 5-2 7 0'),
  ],
  'tearful-eye': (p) => [
    path('M3 9C5 5.5 8 3.5 12 3.5S19 5.5 21 9C19 12.5 16 14.5 12 14.5S5 12.5 3 9Z'),
    round(12, 9, 2.5, p),
    path('M17 15C18.2 16.6 19 17.7 19 18.6A2 2 0 0 1 15 18.6C15 17.7 15.8 16.6 17 15Z'),
  ],
  'mended-heart': () => [
    path('M12 20s-8.5-4.8-8.5-11.2A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 2.8C20.5 15.2 12 20 12 20z'),
    path('M12 6L12 20'),
    path('M9.5 10L14.5 10'),
    path('M9.5 13.5L14.5 13.5'),
    path('M10 17L14 17'),
  ],
  'cupped-heart': () => [
    path('M12 11.5s-5-2.8-5-6a2.6 2.6 0 0 1 5-1 2.6 2.6 0 0 1 5 1c0 3.2-5 6-5 6z'),
    path('M3 11.5V16l5.5 5H11v-3.5c0-1-.5-1.8-1.3-2.3L6.5 13.5'),
    path('M21 11.5V16l-5.5 5H13v-3.5c0-1 .5-1.8 1.3-2.3l3.2-1.7'),
  ],
  'green-ribbon': () => [
    path('M7 20.5l8.5-12.2c.8-1.2 1-2 .8-2.8C16 4 14.3 3 12 3s-4 1-4.3 2.5c-.2.8 0 1.6.8 2.8L17 20.5'),
  ],
  'anchor-grounding': (p) => [
    round(12, 4.5, 2, p),
    path('M12 6.5L12 17.5'),
    path('M8.5 9.5L15.5 9.5'),
    path('M5 11.5C5.5 15.3 8.3 17.5 12 17.5S18.5 15.3 19 11.5'),
    path('M4 21L20 21'),
  ],
  'emotion-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 4.5, p),
    path('M12 2.5v5M12 16.5v5M3.8 7.25l4.3 2.5M15.9 14.25l4.3 2.5M3.8 16.75l4.3-2.5M15.9 9.75l4.3-2.5'),
    dot(10.5, 11),
    dot(13.5, 11),
    path('M10.2 13.5c1 .9 2.6.9 3.6 0'),
  ],
  'safety-plan-card': (p) => [
    rect(4.5, 3, 15, 18, R(2.5, p, 7.5)),
    path('M12 6L15.5 7.3L15.5 9.5C15.5 11.7 14 13.2 12 14C10 13.2 8.5 11.7 8.5 9.5L8.5 7.3Z'),
    path('M8 17.5L16 17.5'),
  ],
  'feelings-chart': (p) => [
    rect(2.5, 3, 19, 18, R(2, p, 9)),
    path('M12 3L12 21'),
    path('M2.5 12L21.5 12'),
    path(
      'M5.6 6.2L6.1 6.2ZM8.6 6.2L9.1 6.2ZM5.5 8.7C6.5 9.7 8.1 9.7 9.1 8.7M15 6.2L15.5 6.2ZM18 6.2L18.5 6.2ZM15 9.3C16 8.3 17.6 8.3 18.6 9.3M5.6 15L6.1 15ZM8.6 15L9.1 15ZM5.8 17.8L8.8 17.8M15 15L15.5 15ZM18 15L18.5 15ZM15 18C16 17.3 17.6 17.3 18.6 18',
    ),
  ],
  'affirmation-cards': (p) => [
    rect(7, 7, 13, 14, R(2, p, 6.5)),
    path('M4 17V5a2 2 0 0 1 2-2h10'),
    path('M13.5 17.5s-3.5-2-3.5-4.3a1.8 1.8 0 0 1 3.5-.7 1.8 1.8 0 0 1 3.5.7c0 2.3-3.5 4.3-3.5 4.3z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'angry-face': P(6, ['shake'], rattle(ALL, [12, 12], 0.8)),
  'tearful-eye': P(
    3,
    ['drip'],
    on([0, 1], [12, 9], pulse(1, { t: 0, w: 0.5, s: -0.06 })),
    on(2, [17, 17.8], pulse(1, { t: 0.3, w: 0.7, y: 1.2 })),
  ),
  'mended-heart': P(5, ['beat'], pop(ALL, [12, 12.12], 0.08)),
  'cupped-heart': P(3, ['lift'], lift(0, [12, 11.5], 1)),
  'green-ribbon': P(1, ['sway'], swing(ALL, [12, 3], 6)),
  'anchor-grounding': P(5, ['drop'], lift([0, 1, 2, 3], [12, 17.5], 1)),
  'emotion-wheel': P(6, ['spin'], swing(ALL, [12, 12], 30)),
  'safety-plan-card': P(3, ['lift'], lift(ALL, [12, 21], 1)),
  'feelings-chart': P(4, ['pop'], pop(ALL, [12, 12], 0.06)),
  'affirmation-cards': P(3, ['deal'], lift([0, 2], [13.5, 21], 1)),
}

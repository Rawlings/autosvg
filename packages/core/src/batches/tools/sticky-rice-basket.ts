// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sticky-rice-basket': 'tools',
  'phin-filter': 'tools',
  'hawker-cart': 'tools',
  'conical-hat': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'sticky-rice-basket': () => [
    path('M5.5 11.5L18.5 11.5L17.5 19C17.3 20 16.5 20.5 15.5 20.5L8.5 20.5C7.5 20.5 6.7 20 6.5 19Z'),
    path('M5.5 11.5C5.5 9 8.5 8 12 8S18.5 9 18.5 11.5'),
    path('M5.5 11.5C3 0 21 0 18.5 11.5'),
    path('M5.84 14.02L9 17L12 14L15 17L18.16 14.02'),
    path('M8 21.5L16 21.5'),
  ],
  'phin-filter': () => [
    path('M12 2.5L12 4.5'),
    path('M8 4.5L16 4.5'),
    path('M8 4.5L8 11.5L16 11.5L16 4.5'),
    path('M4 11.5L20 11.5'),
    path('M7 11.5L8 19.5C8.2 20.7 9 21.5 10 21.5L14 21.5C15 21.5 15.8 20.7 16 19.5L17 11.5'),
    path('M7.8 17.5L16.2 17.5'),
  ],
  'hawker-cart': (p) => [
    path('M3 8L5 3L19 3L21 8C20 10 17.5 10 16.5 8C15.5 10 13 10 12 8C11 10 8.5 10 7.5 8C6.5 10 4 10 3 8Z'),
    path('M5 9.5L5 13'),
    path('M19 9.5L19 13'),
    rect(3, 13, 18, 4.5, R(1, p, 2.25)),
    round(7.5, 19.5, 2, p),
    round(16.5, 19.5, 2, p),
  ],
  'conical-hat': () => [
    path('M12 3.5L21.5 14.5C17.5 17 6.5 17 2.5 14.5Z'),
    path('M7 15.92C6.5 22.42 17.5 22.42 17 15.92'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sticky-rice-basket': P(5, ['sway'], swing(ALL, [12, 2.5], 5)),
  'phin-filter': P(6, ['bounce'], lift([0, 1, 2], [12, 7], 1)),
  'hawker-cart': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'conical-hat': P(2, ['sway'], swing(ALL, [12, 3.5], 6)),
}

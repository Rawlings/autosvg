// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, press, pulse, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'conveyor-toaster': 'appliances',
  'salamander-grill': 'appliances',
  'steam-table': 'appliances',
  'combi-oven': 'appliances',
  'rice-cooker': 'appliances',
  'bain-marie': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'conveyor-toaster': (p) => [
    rect(3, 2.5, 18, 6, R(2, p, 3)),
    path('M4.5 8.5L4.5 17M19.5 8.5L19.5 17'),
    path('M9 17L9 14C7.5 13.2 8.2 11 10 11L14 11C15.8 11 16.5 13.2 15 14L15 17Z'),
    rect(2.5, 17, 19, 4.5, R(2.25, p, 2.25)),
  ],
  'salamander-grill': (p) => [
    rect(3, 3, 18, 7, R(2, p, 3.5)),
    path('M5 10v11M19 10v11'),
    path('M9 12.5C8.2 13.5 9.8 14.5 9 15.5M12 12.5C11.2 13.5 12.8 14.5 12 15.5M15 12.5C14.2 13.5 15.8 14.5 15 15.5'),
    path('M5 18.5L19 18.5'),
  ],
  'steam-table': (p) => [
    path('M2.5 11L21.5 11'),
    rect(4, 11, 16, 5, R(1, p, 2.5)),
    path('M12 11L12 16'),
    path('M5 16L5 21'),
    path('M19 16L19 21'),
    path('M8 8C6.8 6.5 9.2 5 8 3M16 8C14.8 6.5 17.2 5 16 3M12 8C10.8 6.5 13.2 5 12 3'),
  ],
  'combi-oven': (p) => [
    rect(3, 3, 18, 17, R(2, p, 8.5)),
    path('M3 8L21 8'),
    dot(7, 5.5),
    dot(10, 5.5),
    rect(6, 11, 12, 6, R(1, p, 3)),
    path('M6 20L6 21.5'),
    path('M18 20L18 21.5'),
  ],
  'rice-cooker': (p) => [
    path('M4 11L20 11L20 17C20 19 18.5 20.5 16.5 20.5L7.5 20.5C5.5 20.5 4 19 4 17Z'),
    path('M4 11c0-8 16-8 16 0'),
    path('M10 3.5L14 3.5'),
    path('M12 3.5L12 5'),
    round(12, 15.5, 1.5, p),
  ],
  'bain-marie': () => [
    path('M4 10.5L20 10.5L20 17.5C20 19 19 20 17.5 20L6.5 20C5 20 4 19 4 17.5Z'),
    path('M7 10.5L7 4.5L17 4.5L17 10.5'),
    path('M2.5 10.5L21.5 10.5'),
    path('M4 15C5.3 13.8 6.7 13.8 8 15S10.7 16.2 12 15S14.7 13.8 16 15S18.7 16.2 20 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'conveyor-toaster': P(4, ['toast'], rattle(2, [12, 14], 1)),
  'salamander-grill': P(
    4,
    ['grill'],
    on(2, [12, 14], pulse(1, { t: 0, w: 0.6, y: 1 }), pulse(1, { t: 0.3, w: 0.6, y: 0.5 })),
  ),
  'steam-table': P(6, ['steam'], ...stagger([5], { x: 0, y: -0.8 })),
  'combi-oven': P(7, ['cook'], press(4, [12, 14], 1)),
  'rice-cooker': P(5, ['steam'], rattle([1, 2, 3], [12, 7.25], 1)),
  'bain-marie': P(4, ['simmer'], rattle(3, [12, 15], 1)),
}

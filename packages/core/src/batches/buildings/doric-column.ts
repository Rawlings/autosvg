// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'doric-column': 'buildings',
  'ionic-column': 'buildings',
  'corinthian-column': 'buildings',
  arch: 'buildings',
  'gothic-arch': 'buildings',
  'horseshoe-arch': 'buildings',
  'flying-buttress': 'buildings',
  gargoyle: 'buildings',
  'rose-window': 'buildings',
  'stained-glass-window': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'doric-column': () => [
    rect(5.5, 3, 13, 2.5, 0),
    path('M7 5.5c.5 2 1.5 2.5 2.5 2.5h5c1 0 2-.5 2.5-2.5'),
    path('M9.5 8L8.5 19M14.5 8l1 11M12 8v11'),
    rect(5.5, 19, 13, 2.5, 0),
  ],
  'ionic-column': () => [
    path(
      'M7 3.5L17 3.5M7 3.5C5 3.5 3.5 4.5 3.5 6.25S5 9 6.5 9S9 8 9 7S8.2 5.5 7.2 5.7M17 3.5C19 3.5 20.5 4.5 20.5 6.25S19 9 17.5 9S15 8 15 7S15.8 5.5 16.8 5.7',
    ),
    path('M9 7L15 7'),
    path('M9.5 7L9.5 19M12 7L12 19M14.5 7L14.5 19'),
    path('M6 19L18 19'),
    path('M4.5 21L19.5 21'),
  ],
  'corinthian-column': () => [
    rect(5, 2.5, 14, 2.5, 0),
    path('M7 5C7 8 7.5 10 9.5 11M17 5C17 8 16.5 10 14.5 11'),
    path('M12 11L12 8C12 6.5 11 6 10 7M12 8C12 6.5 13 6 14 7'),
    path('M9.5 11L14.5 11'),
    path('M9.5 11L9.5 19.5M14.5 11L14.5 19.5M12 11L12 19.5'),
    rect(6, 19.5, 12, 2, 0),
  ],
  arch: () => [
    path('M4 21L4 11C4 6.6 7.6 3 12 3S20 6.6 20 11L20 21L16 21L16 11C16 8.8 14.2 7 12 7S8 8.8 8 11L8 21Z'),
    path('M2.5 21L21.5 21'),
    path('M4 12h4M16 12h4'),
  ],
  'gothic-arch': () => [
    path('M4.5 21L4.5 12C4.5 7.5 8 4 12 2.5C16 4 19.5 7.5 19.5 12L19.5 21'),
    path('M8.5 21L8.5 12.5C8.5 10 10 8 12 6.5C14 8 15.5 10 15.5 12.5L15.5 21'),
    path('M2.5 21L21.5 21'),
  ],
  'horseshoe-arch': () => [
    path(
      'M6 21L6 14C4.5 12.8 3.5 11.2 3.5 9.5C3.5 5.6 7.3 2.5 12 2.5S20.5 5.6 20.5 9.5C20.5 11.2 19.5 12.8 18 14L18 21',
    ),
    path(
      'M9.5 21L9.5 13C8.2 12.2 7.5 11 7.5 9.8C7.5 7.7 9.5 6 12 6S16.5 7.7 16.5 9.8C16.5 11 15.8 12.2 14.5 13L14.5 21',
    ),
    path('M6 21L9.5 21M14.5 21L18 21'),
  ],
  'flying-buttress': () => [
    path('M15 21V6l3-3 3 3v15'),
    path('M3 21V12h4v9'),
    path('M7 13C11 12.5 13.5 11 15 8'),
    path('M7 17C11 16.5 13.5 14.5 15 11'),
    path('M3 21L21 21'),
    path('M18 9.5L18 12.5'),
  ],
  gargoyle: () => [
    path('M3 3v18'),
    path(
      'M3 10L8 10C10 10 11 9 12 8L13.5 10.5C15.5 10 17.5 11 20 12L18 13.5L20 15.5C17 16.5 15 16.5 13 15C11.5 16 9.5 16.5 8 16L3 16',
    ),
    dot(14, 12.5),
    path('M8 10C8.5 7 7 5 5.5 4.5C6 7 5 8.5 3 9'),
  ],
  'rose-window': (p) => [
    round(12, 12, 9.5, p),
    path(
      'M12 10C10 8 10 5.5 12 4.5C14 5.5 14 8 12 10zM12 14C14 16 14 18.5 12 19.5C10 18.5 10 16 12 14zM13.73 11C14.46 8.27 16.63 7.02 18.5 8.25C18.63 10.48 16.46 11.73 13.73 11zM13.73 13C14.46 15.73 16.63 16.98 18.5 15.75C18.63 13.52 16.46 12.27 13.73 13zM10.27 13C9.54 15.73 7.37 16.98 5.5 15.75C5.37 13.52 7.54 12.27 10.27 13zM10.27 11C9.54 8.27 7.37 7.02 5.5 8.25C5.37 10.48 7.54 11.73 10.27 11z',
    ),
  ],
  'stained-glass-window': () => [
    path('M4.5 21.5L4.5 10C4.5 5.6 7.9 2.5 12 2.5S19.5 5.6 19.5 10L19.5 21.5Z'),
    path('M12 2.5L12 21.5M4.5 11L19.5 11'),
    path('M4.5 16.25L12 11L19.5 16.25L12 21.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'doric-column': P(4, ['stand'], press([0, 1], [12, 3], 1)),
  'ionic-column': P(5, ['stand'], press([0, 1], [12, 3.5], 1)),
  'corinthian-column': P(6, ['stand'], press(0, [12, 2.5], 1)),
  arch: P(3, ['rise'], lift(0, [12, 21], 1)),
  'gothic-arch': P(3, ['rise'], lift([0, 1], [12, 21], 1)),
  'horseshoe-arch': P(3, ['rise'], lift([0, 1, 2], [12, 21], 1)),
  'flying-buttress': P(6, ['brace'], swing([2, 3], [15, 10], 4)),
  gargoyle: P(4, ['spout'], press(1, [3, 12.1], 1.2)),
  'rose-window': P(2, ['glint'], swing(1, [12, 12], 30)),
  'stained-glass-window': P(3, ['glint'], pop(2, [12, 16.25], 0.06)),
}

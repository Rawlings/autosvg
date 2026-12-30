// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hash-brown': 'food',
  'biscuit-gravy': 'food',
  'coleslaw-cup': 'food',
  'sub-sandwich': 'food',
  brownie: 'food',
  'cinnamon-roll': 'food',
  'cheesecake-slice': 'food',
  'layer-cake': 'food',
}

export const recipes: Record<string, Recipe> = {
  'hash-brown': () => [
    path(
      'M7 5.5L9 6.3L11 5.3L13 6.3L15.5 5.3L17 6.6C19.5 6.6 20 8.1 20.5 9.5L19.5 11L21.5 12.5L20 14.3L21 16.3C20 17.8 19 18.8 17 18.8L15 18L13 19L11 18L8.5 19L7 17.8C4.5 17.8 4 16.3 3.5 14.8L4.5 13.3L2.5 11.8L4 10L3 8C4 6.5 5 5.5 7 5.5Z',
    ),
    path('M7.5 11L10 9.5'),
    path('M13.5 10L16 9'),
    path('M9 15L11.5 14'),
    path('M14.5 13.5L16.5 15'),
  ],
  'biscuit-gravy': () => [
    path('M3 15C3 13 6 11.5 12 11.5S21 13 21 15L21 17.5C21 19.5 18 21 12 21S3 19.5 3 17.5Z'),
    path('M3 16c2 2 6 2 9 2s7 0 9-2'),
    path(
      'M7 12C6.5 14 7.5 15.5 8.5 15S9 13 10.5 13.5S11 15 12.5 15S13.5 12 15 12.5S15.5 14.5 16.5 14S17.5 12.5 16.95 11.95',
    ),
    path('M12 9L12 7.5C12 6 10.5 5 9 5.5L4.5 3.5'),
    path('M12 5.5C15 2.5 21 3.5 21 7L18 10L14 10Z'),
  ],
  'coleslaw-cup': () => [
    path('M3.5 11L20.5 11L18 18.5A2 2 0 0 1 16 20L8 20A2 2 0 0 1 6 18.5Z'),
    path('M6 11C6 7 8.5 5 11.51 6.42'),
    path('M9 11C10 8 13 3 17 4'),
    path('M12 11C14 8 17 8 19 11'),
    path('M4.5 8C6 7 7.5 7 8.5 8'),
  ],
  'sub-sandwich': () => [
    path('M2.5 9.5C2.5 3 21.5 3 21.5 9.5Z'),
    path(
      'M3 12.5C4.5 12.5 4.5 13.5 6 13.5S7.5 12.5 9 12.5S10.5 13.5 12 13.5S13.5 12.5 15 12.5S16.5 13.5 18 13.5S19.5 12.5 21 12.5',
    ),
    path('M3 16.5L21 16.5C21 18 19.8 19 18.3 19L5.7 19C4.2 19 3 18 3 16.5Z'),
    path('M7 7L8.34 4.96'),
    path('M11.5 6.5L13.02 4.65'),
    path('M16 7L17.74 5.52'),
  ],
  brownie: () => [
    path('M3 9.5L12 5.5L21 9.5L12 13.5Z'),
    path('M3 9.5L3 15L12 19L21 15L21 9.5'),
    path('M12 13.5L12 19'),
    path('M8 9.5L10.5 9'),
    path('M13 10.5L15.5 9.5'),
  ],
  'cinnamon-roll': () => [
    path('M3 10C3 6 7 4 12 4S21 6 21 10S17 16.5 12 16.5S3 14 3 10Z'),
    path('M3 10L3 14C3 18 7 20.5 12 20.5S21 18 21 14L21 10'),
    path('M12 10C12.8 9.4 14.5 9.8 14 11S10 12.5 9 10.5S10 7 13 7S18 8.5 17.5 10.5S14.5 14 11.5 13.5'),
  ],
  'cheesecake-slice': () => [
    path('M3 12L16 6.5L21 12Z'),
    path('M3 12v7a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-7'),
    path('M3 16.5L21 16.5'),
    path('M12 8.16C10 6.5 10 3.5 12 3.5C12.5 3.5 13 3.7 13.5 4C14 3.7 14.5 3.5 15 3.5C17 3.5 16.5 6.5 13.77 7.45'),
  ],
  'layer-cake': (p) => [
    rect(4, 9, 16, 12, R(2, p, 6)),
    path('M4 15L20 15'),
    path('M4 11.5C5.3 13 6.7 13 8 11.5S10.7 10 12 11.5S14.7 13 16 11.5S18.7 10 20 11.5'),
    path('M12 9L12 6'),
    dot(12, 4),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hash-brown': P(5, ['rattle'], rattle(ALL, [12, 12.15], 1)),
  'biscuit-gravy': P(5, ['swing'], swing([3, 4], [21, 3.5], 8)),
  'coleslaw-cup': P(5, ['pop'], pop([1, 2, 3, 4], [11.75, 11], 0.1)),
  'sub-sandwich': P(6, ['press'], press([0, 3, 4, 5], [12, 9.5], 1)),
  brownie: P(5, ['lift'], lift(ALL, [12, 19], 1)),
  'cinnamon-roll': P(3, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'cheesecake-slice': P(4, ['lift'], lift(3, [13.36, 8.16], 1.5)),
  'layer-cake': P(5, ['pop'], pop([3, 4], [12, 9], 0.1)),
}

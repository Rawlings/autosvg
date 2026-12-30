// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fire-helmet': 'people',
  'fire-axe': 'people',
  'fire-hose': 'people',
  'fire-alarm': 'people',
  'smoke-detector': 'people',
  'sprinkler-head': 'people',
  'exit-sign': 'people',
  'life-vest': 'people',
  'search-light': 'people',
}

export const recipes: Record<string, Recipe> = {
  'fire-helmet': () => [
    path('M5 16C5 8.5 7.5 4.5 12 4.5S19 8.5 18.67 16.64'),
    path('M3 16h13c2 0 4 1 5 3H7c-2 0-4-1-4-3z'),
    path('M10 4.85L10 9L12 11L14 9L14 4.85'),
  ],
  'fire-axe': (p) => [
    path(
      'M14.04 5.72L17.22 8.9C18.28 9.96 19.56 10.11 21.11 9.96C21.68 13.64 18.43 16.89 14.75 16.33C14.96 14.7 14.75 13.5 13.69 12.44L10.51 9.26C11.57 8.2 10.86 6.07 9.09 4.31C10.86 6.07 12.98 6.78 14.04 5.72Z',
    ),
    poly(
      [
        [10.86, 9.61],
        [12.98, 11.73],
        [4.5, 20.22],
        [2.37, 18.1],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.2 15.27L7.32 17.39'),
  ],
  'fire-hose': (p) => [
    path(
      'M10.5 13C12.43 13 14 11.43 14 9.5S12.43 6 10.5 6C7.74 6 5.5 8.24 5.5 11S7.74 16 10.5 16C14.09 16 17 13.09 17 9.5S14.09 3 10.5 3C6.08 3 2.5 6.58 2.5 11S6.08 19 10.5 19L14 19',
    ),
    poly(
      [
        [14, 17],
        [16.5, 17],
        [21.5, 18],
        [21.5, 20],
        [16.5, 21],
        [14, 21],
      ],
      [0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
      p,
    ),
    path('M16.5 17L16.5 21'),
  ],
  'fire-alarm': (p) => [
    rect(4, 3, 16, 18, R(2.5, p, 8)),
    path(
      'M12 6C12.5 8 15.5 9 15.5 12A3.5 3.5 0 0 1 8.5 12C8.5 10.5 9.5 9.5 10 9C10.5 10 11 10.5 11.5 10.5C11 9 11 7.5 12 6Z',
    ),
    path('M8 18L16 18'),
  ],
  'smoke-detector': (p) => [
    poly(
      [
        [3, 3],
        [21, 3],
        [19, 8.5],
        [5, 8.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 8.5c0 2.2 1.8 3.5 4 3.5s4-1.3 4-3.5'),
    dot(16, 6),
    path('M7.5 5.75L11.5 5.75'),
    path('M9 21.5c-2-1.8 2-3.7 0-5.5M15 21.5c-2-1.8 2-3.7 0-5.5'),
  ],
  'sprinkler-head': (p) => [
    path('M2.5 3L21.5 3'),
    rect(9.5, 3, 5, 3, R(0.5, p, 1.5)),
    path('M10 6L8.5 9L12 12L15.5 9L14 6'),
    path('M7 12L17 12'),
    path('M6.5 15.5L3.5 18.5M17.5 15.5L20.5 18.5'),
    path('M9.5 16L8 21.5M14.5 16L16 21.5'),
    path('M12 16L12 21.5'),
  ],
  'exit-sign': (p) => [
    round(11.5, 4.5, 2, p),
    path('M5.5 11.5L7.5 8.5L11 8.5L13.5 11.5L17 11.5M11 8.5L9 13.5L12.5 16.5L12.5 21.5M9 13.5L6.5 17.5L3 17.5'),
    pline(
      [
        [16, 2.5],
        [21, 2.5],
        [21, 21.5],
        [16, 21.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'life-vest': (p) => [
    path(
      'M8.5 3C6.5 3 5.5 4.5 5.5 7C5.5 9 4 10 4 12L4 19C4 20.2 4.8 21 6 21L9.5 21C10.3 21 11 20.3 11 19.5L11 12C11 10 9 9 9 7L9 4C9 3.4 8.6 3 8 3Z',
    ),
    path(
      'M15.5 3C17.5 3 18.5 4.5 18.5 7C18.5 9 20 10 20 12L20 19C20 20.2 19.2 21 18 21L14.5 21C13.7 21 13 20.3 13 19.5L13 12C13 10 15 9 15 7L15 4C15 3.4 15.4 3 16 3Z',
    ),
    path('M9 4C10.7 2.7 13.3 2.7 15 4'),
    path('M4 16h7M13 16h7'),
    rect(10, 14.5, 4, 3, R(0.75, p, 1.5)),
  ],
  'search-light': (p) => [
    poly(
      [
        [1.35, 12.35],
        [9.15, 7.85],
        [13.65, 15.65],
        [5.85, 20.15],
      ],
      [3, 3, 3, 3],
      p,
    ),
    poly(
      [
        [8.4, 6.55],
        [10.56, 5.3],
        [16.56, 15.7],
        [14.4, 16.95],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M13.48 5.35L15.51 1.87'),
    path('M16.16 9L19.19 7.25'),
    path('M17.98 13.15L22.01 13.13'),
    path('M7.5 18.98L7.5 22'),
    path('M3.5 22L11.5 22'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fire-helmet': P(3, ['nod'], lift(ALL, [12, 19], 1)),
  'fire-axe': P(3, ['chop'], swing(ALL, [12.09, 11.95], -10)),
  'fire-hose': P(3, ['spray'], lift([1, 2], [17.75, 19], 0.8)),
  'fire-alarm': P(3, ['ring'], rattle(ALL, [12, 12], 0.8)),
  'smoke-detector': P(5, ['alert'], lift(4, [12, 21.5], 1)),
  'sprinkler-head': P(7, ['spray'], ...stagger([4, 5, 6], { x: 0, y: 1 })),
  'exit-sign': P(3, ['run'], lift([0, 1], [10, 12], 1)),
  'life-vest': P(5, ['float'], lift(ALL, [12, 12], 1)),
  'search-light': P(7, ['sweep'], swing([0, 1, 2, 3, 4], [7.5, 18.5], 8)),
}

// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'oxford-shoe': 'fashion',
  'derby-shoe': 'fashion',
  'monk-strap-shoe': 'fashion',
  brogue: 'fashion',
  'boat-shoe': 'fashion',
  'driving-moccasin': 'fashion',
  espadrille: 'fashion',
  clog: 'fashion',
  slingback: 'fashion',
  'kitten-heel': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'oxford-shoe': () => [
    path('M3 7L8.5 7C9.5 9.5 12.5 9.5 14 8.5L16 11C19.5 11.5 21.5 12.5 21.5 15.5L3 15.5Z'),
    path('M3 15.5L3 17.5L8 17.5L8 15.5L21.5 15.5'),
    path('M16 11C15 12 15 14 15.8 15.5'),
    path('M10.2 11.5L9.2 13'),
    path('M13 11.5L12 13'),
  ],
  'derby-shoe': () => [
    path('M3 6.5L8.5 6.5C9.5 9 12.5 9 14 8L16 10.5C19.5 11 21.5 12 21.5 15L3 15Z'),
    path('M7.5 6.5C8 10 10 12 14.5 12L16 10.5'),
    path('M3 15L3 17.5L9 17.5L9 15'),
    path('M11.1 8.57L10.14 11.05'),
    path('M13.19 8.39L12.44 11.84'),
  ],
  'monk-strap-shoe': (p) => [
    path('M3 6.5L8.5 6.5C9.5 9 12.5 9 14 8L16 10.5C19.5 11 21.5 12 21.5 15L3 15Z'),
    path('M9 7.81C9.5 10.5 9.5 12.5 9 15'),
    path('M13.42 8.31C14.5 10.5 14.5 12.5 14 15'),
    rect(10.5, 10.5, 2.5, 2.5, R(0.5, p, 1.25)),
    path('M3 15L3 17.5L8.5 17.5L8.5 15'),
  ],
  brogue: () => [
    path('M3 6.5L8.5 6.5C9.5 9 12.5 9 14 8L16 10.5C19.5 11 21.5 12 21.5 15L3 15Z'),
    path('M20.98 12.81C19 14.5 14.5 13.5 16 10.5'),
    path('M3 15L3 17.5L8.5 17.5L8.5 15'),
    dot(13, 13),
    dot(10, 13),
    dot(7, 12),
  ],
  'boat-shoe': (p) => [
    path('M3 6.5C5 8.5 8 8.5 10 7L14 9.5C18 10.5 21.5 11.5 21.5 14.5L3 14.5Z'),
    rect(3, 14.5, 18.5, 3, R(1.5, p, 1.5)),
    path('M3 10.5L9.5 10.5C11 13 17 13 18.95 11.1'),
    path('M9.5 10.5L8 14.5'),
    path('M9.5 10.5L11 14.5'),
  ],
  'driving-moccasin': () => [
    path('M3 7C5 9 8.5 9 10.5 7.5C13 9.5 21.5 9.5 21.5 14.5L3 14.5Z'),
    path('M10.5 7.5C11 11.5 17 12.5 20.29 11.72'),
    dot(4.5, 17),
    dot(8, 17),
    dot(14, 17),
    dot(18, 17),
  ],
  espadrille: (p) => [
    path('M3 6.5C5 9 8 9 10 7.5C13 10.5 21.5 9.5 21.5 13.5L3 13.5Z'),
    rect(2.5, 13.5, 19, 4, R(2, p, 2)),
    path('M7 13.5L8.5 17.5'),
    path('M11.5 13.5L13 17.5'),
    path('M16 13.5L17.5 17.5'),
  ],
  clog: () => [
    path('M3 10C6 12.5 9.5 11 10.5 6.5C15.5 4.5 21 7.5 21 13.5L3 13.5Z'),
    path('M3 13.5C3 16.5 4 18 5.5 18L8.5 18L10.5 16L14.5 16L16.5 18L17.5 18C19.5 18 21 16 21 13.5'),
    path('M12.5 6C12.5 9.5 15.5 11 20.5 10.5'),
  ],
  slingback: () => [
    path(
      'M4.5 6.5C6.5 11 10.5 13.5 13.5 13.5C15.5 13.5 16.5 12.5 17.5 11.5C19.5 12.5 21.5 14.5 21 17.5L14.5 17.5C12 17.5 9.5 14 6 13',
    ),
    path('M4.5 6.5C2.5 7.5 2.5 10.5 4 12L6 13'),
    path('M4.2 12.1L5 18L6 18L6 13'),
    path('M4.5 6.5C6 5.5 7.5 6.5 8.5 11.5'),
  ],
  'kitten-heel': () => [
    path(
      'M3 7.5C4.5 11.5 8 13.5 11 14C13 14 14.5 13 15.5 12C18 13.5 20.5 14.5 21.5 17L14 17C11 17 9 14 5.5 13L3 12.5Z',
    ),
    path('M4 12.7C5 14.5 4.5 16 4.5 17L6 17C6 15.5 6 14.5 7 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'oxford-shoe': P(5, ['lift'], lift(ALL, [12.25, 17.5], 1)),
  'derby-shoe': P(5, ['lift'], lift(ALL, [12.25, 17.5], 1)),
  'monk-strap-shoe': P(5, ['lift'], lift(ALL, [12.25, 17.5], 1)),
  brogue: P(6, ['lift'], lift(ALL, [12.25, 17.5], 1)),
  'boat-shoe': P(5, ['lift'], lift(ALL, [12.25, 17.5], 1)),
  'driving-moccasin': P(6, ['lift'], lift(ALL, [12.25, 17.5], 1)),
  espadrille: P(5, ['lift'], lift(ALL, [12, 17.5], 1)),
  clog: P(3, ['lift'], lift(ALL, [12, 18], 1)),
  slingback: P(4, ['lift'], lift(ALL, [12, 18], 1)),
  'kitten-heel': P(2, ['lift'], lift(ALL, [12.25, 17], 1)),
}

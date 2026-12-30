// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  incisor: 'medical',
  'canine-tooth': 'medical',
  'tooth-cross-section': 'medical',
  'tooth-root': 'medical',
  'dental-implant': 'medical',
  'dental-crown': 'medical',
  'dental-bridge': 'medical',
  dentures: 'medical',
  'tooth-filling': 'medical',
  'cavity-tooth': 'medical',
}

export const recipes: Record<string, Recipe> = {
  incisor: () => [
    path(
      'M6.5 4.5C6.5 3.5 7.2 3 8 3H16C16.8 3 17.5 3.5 17.5 4.5C17.5 7.5 17 10 16 12C14.8 15 14 21.5 12 21.5S9.2 15 8 12C7 10 6.5 7.5 6.5 4.5z',
    ),
    path('M8 12Q12 14.5 16 12'),
  ],
  'canine-tooth': () => [
    path(
      'M12 2.5C13.5 4.5 17 6.5 17 9.5C17 11 16.4 11.9 16 13C14.8 16.5 13.8 21.5 12 21.5S9.2 16.5 8 13C7.6 11.9 7 11 7 9.5C7 6.5 10.5 4.5 12 2.5z',
    ),
    path('M8 13Q12 15.5 16 13'),
  ],
  'tooth-cross-section': () => [
    path(
      'M12 4.5C10.5 4.5 9 3 6.8 3C4 3 3.5 5.5 3.5 8C3.5 11 5 12.5 5.5 15C6 18 6.3 21.5 8.3 21.5C10.5 21.5 10.3 17 12 17S13.5 21.5 15.7 21.5C17.7 21.5 18 18 18.5 15C19 12.5 20.5 11 20.5 8C20.5 5.5 20 3 17.2 3C15 3 13.5 4.5 12 4.5z',
    ),
    path('M8.5 18V14C8.5 12 7.5 11 7.5 9C7.5 7 9.5 7 12 8.5C14.5 7 16.5 7 16.5 9C16.5 11 15.5 12 15.5 18'),
  ],
  'tooth-root': () => [
    path(
      'M5 3.5C7 2 9.5 3.5 12 3.5S17 2 19 3.5C21 5 20.5 8 19 9.5L20 19.5C20.3 22 17.5 22 17 20L15 13.5L13.3 20C12.8 22 11.2 22 10.7 20L9 13.5L7 20C6.5 22 3.7 22 4 19.5L5 9.5C3.5 8 3 5 5 3.5z',
    ),
    path('M5 9.5L19 9.5'),
  ],
  'dental-implant': () => [
    path('M7 3C9 1.5 10.5 3.5 12 3.5S15 1.5 17 3C19 4.5 18 8 16 10H8C6 8 5 4.5 7 3z'),
    path('M12 10L12 21.5'),
    path('M8.5 13.5L15.5 12.5'),
    path('M9 17L15 16'),
    path('M10 20.5L14 19.5'),
  ],
  'dental-crown': () => [
    path('M6.5 3C8.5 1.7 10 3.5 12 3.5S15.5 1.7 17.5 3C19.8 4.5 19 9 17.5 11H6.5C5 9 4.2 4.5 6.5 3z'),
    path(
      'M7.5 16C8 13.5 16 13.5 16.5 16C17 19 16.5 21.5 14.5 21.5C13 21.5 13.5 18.5 12 18.5S11 21.5 9.5 21.5C7.5 21.5 7 19 7.5 16z',
    ),
  ],
  'dental-bridge': () => [
    path('M3 7C3 4 8 4 9 7C10 4 14 4 15 7C16 4 21 4 21 7L21 12L3 12Z'),
    path('M9 7L9 12'),
    path('M15 7L15 12'),
    path('M4 12C4.5 17 5 19 6 19S7.5 17 8 12'),
    path('M16 12C16.5 17 17 19 18 19S19.5 17 20 12'),
  ],
  dentures: () => [
    path('M3 7C3 4 8 3 12 3S21 4 21 7V8C21 11 16.5 11 16.5 8C16.5 11 12 11 12 8C12 11 7.5 11 7.5 8C7.5 11 3 11 3 8z'),
    path(
      'M3 17C3 20 8 21 12 21S21 20 21 17V16C21 13 16.5 13 16.5 16C16.5 13 12 13 12 16C12 13 7.5 13 7.5 16C7.5 13 3 13 3 16z',
    ),
  ],
  'tooth-filling': (p) => [
    path(
      'M12 4.5C10.5 4.5 9 3 6.8 3C4 3 3.5 5.5 3.5 8C3.5 11 5 12.5 5.5 15C6 18 6.3 21.5 8.3 21.5C10.5 21.5 10.3 16.5 12 16.5S13.5 21.5 15.7 21.5C17.7 21.5 18 18 18.5 15C19 12.5 20.5 11 20.5 8C20.5 5.5 20 3 17.2 3C15 3 13.5 4.5 12 4.5z',
    ),
    round(12, 10, 4, p),
    path('M10.08 13.51L15.51 8.08'),
    path('M8.49 11.92L13.92 6.49'),
  ],
  'cavity-tooth': () => [
    path(
      'M12 4.5C10.5 4.5 9 3 6.8 3C4 3 3.5 5.5 3.5 8C3.5 11 5 12.5 5.5 15C6 18 6.3 21.5 8.3 21.5C10.5 21.5 10.3 16 12 16S13.5 21.5 15.7 21.5C17.7 21.5 18 18 18.5 15C19 12.5 20.5 11 20.5 8C20.5 5.5 20 3 17.2 3C15 3 13.5 4.5 12 4.5z',
    ),
    path('M12.5 7C14.5 6 17 7.3 16.5 9.5C16 11.7 14.8 13 13.5 11.8C11.3 12.5 10.2 10 11.8 9C11.3 8 11.7 7.4 12.5 7z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  incisor: P(2, ['pop'], pop(ALL, [12, 12.25], 0.1)),
  'canine-tooth': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'tooth-cross-section': P(2, ['pulse'], pop(1, [12, 12.72], 0.15)),
  'tooth-root': P(2, ['lift'], lift(ALL, [12, 21.5], 1)),
  'dental-implant': P(5, ['press'], press(ALL, [12, 21.5], 1)),
  'dental-crown': P(2, ['lift'], lift(0, [12, 11], 1)),
  'dental-bridge': P(5, ['press'], press(ALL, [12, 19], 1)),
  dentures: P(2, ['lift'], lift(1, [12, 13.75], 1)),
  'tooth-filling': P(4, ['pop'], pop([1, 2, 3], [12, 10], 0.15)),
  'cavity-tooth': P(2, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
}

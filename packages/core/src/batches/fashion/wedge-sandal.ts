// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wedge-sandal': 'fashion',
  'platform-shoe': 'fashion',
  'stiletto-pump': 'fashion',
  'mary-jane': 'fashion',
  'ballet-flat': 'fashion',
  'gladiator-sandal': 'fashion',
  'sport-sandal': 'fashion',
  'slide-sandal': 'fashion',
  'wooden-sandal': 'fashion',
  'high-top-sneaker': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'wedge-sandal': () => [
    path('M3 7.5C5.5 12 10.5 15 14.5 16L21 16L21 19L15.5 19L11.5 17.5L7.5 19L3 19Z'),
    path('M3 7.5L3 5L7 5L7 10.5'),
    path('M13 15.5C13.5 11.5 17.5 11.5 18.5 16'),
  ],
  'platform-shoe': (p) => [
    path('M3.5 5C5.5 8.5 8.5 10 11.5 10.5C16.5 10.5 20.5 11.5 20.5 15L12 15C9.5 15 8 12.5 3.5 12Z'),
    rect(11.5, 15, 9, 4.5, R(1.5, p, 2.25)),
    path('M3.5 12L3.5 19.5L8 19.5L9 13.5'),
    path('M11.5 15L8.3 13.58'),
  ],
  'stiletto-pump': () => [
    path(
      'M2.5 5C4 9.5 7.5 12 11 12.5C13 12.5 14.5 11.5 15.5 10C17.5 13 19.5 15.5 21.5 18.5L15.5 18.5C12 18.5 8.5 13 5 12L2.5 11Z',
    ),
    path('M2.7 11.1L3.5 19L4.5 19L5.5 12.2'),
  ],
  'mary-jane': () => [
    path(
      'M3.5 6C5.5 6 6 8 7.5 9C10 11 13 11 15 9.5C18.5 10 21.5 11.5 21.5 14.5L21.5 15.5L3.5 15.5C2.5 12.5 2.5 8.5 3.5 6Z',
    ),
    path('M7.5 9C8 4.5 13.5 4.5 14.5 9.8'),
    dot(13, 13),
    path('M3.5 15.5L3.5 18L8.5 18L8.5 15.5'),
  ],
  'ballet-flat': () => [
    path(
      'M3 9C3.5 8 5 8.5 6 9.5C7.5 11.5 12 12.5 15.5 11C18.5 11 21.5 12.5 21.5 14.5C21.5 15.5 20.5 16 19 16L4 16C3 16 2.5 15 2.5 13.5C2.5 11.5 2.5 10 3 9Z',
    ),
    path('M15.5 11C13 8.5 12.5 10.5 15.5 11C18.5 10.5 18 8.5 15.5 11Z'),
  ],
  'gladiator-sandal': (p) => [
    rect(2.5, 17.5, 19, 3, R(1.5, p, 1.5)),
    path('M5.5 3.5C6.5 9 5 13 5 17.5'),
    path('M11.5 4.5C11 9 12 11.5 15 12.5C18.5 13.5 20 15 20 17.5'),
    path('M5.66 4.52L11.5 8'),
    path('M5.79 8.99L11.5 4.5'),
    path('M5.5 11.5L14.05 12.1'),
  ],
  'sport-sandal': () => [
    path('M2.5 13C9 14 16 13 21.5 14.5L21.5 16C21.5 17 20.5 18 19 18L5 18C3.5 18 2.5 17 2.5 15.5Z'),
    path('M4.5 13.2L4.5 6L8.5 6L8.5 13.4'),
    path('M8.5 7C11 7.5 12 10 13 13.58'),
    path('M14.99 13.64C15 9.5 19 9.5 19.5 14'),
    path('M4.5 9.5L8.5 9.5'),
  ],
  'slide-sandal': (p) => [
    rect(2.5, 12.5, 19, 4.5, R(2.2, p, 2.25)),
    path('M7.5 12.5C8 5.5 17 5.5 19 12.5'),
    path('M11 12.5C11.5 9 14 8.5 15.5 12.5'),
  ],
  'wooden-sandal': (p) => [
    rect(2.5, 11.5, 19, 3.5, R(1, p, 1.75)),
    rect(6, 15, 3, 4, R(0.5, p, 1.5)),
    rect(15, 15, 3, 4, R(0.5, p, 1.5)),
    path('M5 11.5C8 11 12 9 13.5 5.5C14 8.5 16.5 10.5 19 11.5'),
    path('M13.5 5.5L14.5 11.5'),
  ],
  'high-top-sneaker': (p) => [
    path('M4 4.5L11 4.5C11.5 7 12 9 13 10.5L15.5 13C18.5 13.5 21 14.5 21 17L4 17Z'),
    path('M4 17L4 18.5C4 19.5 4.5 20 5.5 20L19.5 20C20.5 20 21 19.5 21 18.5L21 17'),
    round(8, 10, 2, p),
    path('M13 10.5L11 12'),
    path('M15 12.5L13 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wedge-sandal': P(3, ['lift'], lift(ALL, [12, 19], 1)),
  'platform-shoe': P(4, ['lift'], lift(ALL, [12, 19.5], 1)),
  'stiletto-pump': P(2, ['lift'], lift(ALL, [12, 19], 1)),
  'mary-jane': P(4, ['lift'], lift(ALL, [12.13, 18], 1)),
  'ballet-flat': P(2, ['lift'], lift(ALL, [12, 16], 1)),
  'gladiator-sandal': P(6, ['lift'], lift(ALL, [12, 20.5], 1)),
  'sport-sandal': P(5, ['lift'], lift(ALL, [12, 18], 1)),
  'slide-sandal': P(3, ['lift'], lift(ALL, [12, 17], 1)),
  'wooden-sandal': P(5, ['lift'], lift(ALL, [12, 19], 1)),
  'high-top-sneaker': P(5, ['lift'], lift(ALL, [12.5, 20], 1)),
}

// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, press, stagger, wave } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'contact-sheet': 'photo',
  'slide-projector': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'contact-sheet': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    rect(7, 5.5, 3.5, 3, R(0.5, p, 1.5)),
    rect(13.5, 5.5, 3.5, 3, R(0.5, p, 1.5)),
    rect(7, 11, 3.5, 3, R(0.5, p, 1.5)),
    rect(13.5, 11, 3.5, 3, R(0.5, p, 1.5)),
    path('M7 17.5L17 17.5'),
  ],
  'slide-projector': (p) => [
    rect(3, 11.5, 15, 7.5, R(2, p, 3.75)),
    path('M4.5 11.5A6 6 0 0 1 16.5 11.5'),
    path('M10.5 5.5L10.5 8.5M7.5 6.3L9 8.9M13.5 6.3L12 8.9'),
    rect(18, 13, 3.5, 4.5, R(0.75, p, 1.75)),
    path('M6 15.5L10 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'contact-sheet': P(6, ['browse'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
  'slide-projector': P(5, ['project'], press(3, [19.75, 15.25], 0.8), on(2, [10.5, 7.2], wave(1, { n: 1, r: 10 }))),
}

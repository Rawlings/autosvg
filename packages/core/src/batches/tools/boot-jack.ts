// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, press, pulse } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'boot-jack': 'tools',
  'shoe-sizer': 'tools',
  'boot-dryer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'boot-jack': () => [
    path('M5 2.5L11 2.5L11 9C12 11.5 18.5 11 18.5 15L18.5 16.5L10 16.5L8.5 14.5L5 15Z'),
    path('M2.5 15.5L21.5 21.5'),
    path('M9 17.2L7.5 19.5L6 16.4'),
    path('M4 21.5L21.5 21.5'),
  ],
  'shoe-sizer': (p) => [
    rect(3, 2.5, 18, 19, R(2.5, p, 9)),
    path(
      'M11.5 6C9 6 8.5 8.5 9 11C9.5 13 10 13.5 9.5 15.5C9 18 13.5 18.5 13.5 15.5C13.5 13.5 15 12 14.5 9C14.2 7 13 6 11.5 6Z',
    ),
    path('M21 6L18 6'),
    path('M21 10L18.5 10'),
    path('M21 14L18 14'),
    path('M21 18L18.5 18'),
  ],
  'boot-dryer': (p) => [
    path('M6 2.5L12 2.5L12 7.5C12.5 9 15 9.5 17 10C19 10.7 19.5 11.5 19.5 13L6 13Z'),
    path('M9 13L9 18'),
    rect(4, 18, 16, 3.5, R(1.5, p, 1.75)),
    path('M15 18C14 15.8 16 15 15 13'),
    path('M18.5 18C17.5 15.8 19.5 15 18.5 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'boot-jack': P(4, ['lift'], lift(0, [11.75, 9.5], 1.5)),
  'shoe-sizer': P(6, ['press'], press(1, [11.71, 11.78], 0.8)),
  'boot-dryer': P(5, ['lift'], lift(0, [12.75, 7.75], 1), on([3, 4], [16.75, 15.5], pulse(1, { y: -1 }))),
}

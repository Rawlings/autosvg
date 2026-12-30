// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kettle-tray': 'appliances',
  'pod-coffee-tray': 'appliances',
  'remote-control': 'appliances',
  'fan-coil': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'kettle-tray': () => [
    path('M4 16L4 11.5C4 9 6 7.5 8 7.5S12 9 12 11.5L12 16Z'),
    path('M5.43 8.5C5.5 3.5 10.5 3.5 10.57 8.5'),
    path('M4 11.5L2.5 9.5'),
    path('M15 11.5L19.5 11.5L19.5 14C19.5 15.2 18.5 16 17.25 16S15 15.2 15 14Z'),
    path('M2.5 16L21.5 16L21.5 18C21.5 18.8 20.8 19.5 20 19.5L4 19.5C3.2 19.5 2.5 18.8 2.5 18Z'),
  ],
  'pod-coffee-tray': () => [
    path('M4.5 16.5L5.5 11.5C6 9.5 10 9.5 10.5 11.5L11.5 16.5'),
    path('M13.5 10L18 10L18 14C18 15.5 17 16.5 15.75 16.5S13.5 15.5 13.5 14Z'),
    path('M18 11C21 11 21 14 18 14'),
    path('M15.8 7.5C14.8 6.5 16.8 5.5 15.8 4'),
    path('M2.5 16.5L21.5 16.5L21.5 18.5C21.5 19.3 20.8 20 20 20L4 20C3.2 20 2.5 19.3 2.5 18.5Z'),
  ],
  'remote-control': (p) => [
    rect(7, 2.5, 10, 19, R(3, p, 5)),
    round(12, 8, 2.5, p),
    dot(10, 13.5),
    dot(14, 13.5),
    dot(10, 17),
    dot(14, 17),
  ],
  'fan-coil': (p) => [
    rect(3.5, 11, 17, 10, R(2, p, 5)),
    path('M7 14.5L17 14.5'),
    path('M7 17.5L17 17.5'),
    path('M7.5 8C6 6.5 9 5 7.5 3'),
    path('M12 8C10.5 6.5 13.5 5 12 3'),
    path('M16.5 8C15 6.5 18 5 16.5 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kettle-tray': P(5, ['lift'], lift(3, [17.25, 16], 1)),
  'pod-coffee-tray': P(5, ['lift'], lift(3, [15.8, 7.5], 1)),
  'remote-control': P(6, ['press'], press(ALL, [12, 21.5], 0.8)),
  'fan-coil': P(6, ['lift'], lift([3, 4, 5], [12, 5.5], 1)),
}

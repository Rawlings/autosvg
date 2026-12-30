// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'parallel-ladder-wall': 'sport',
  'trampoline-mini': 'sport',
  'stability-disc': 'sport',
  'wrist-roller': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'parallel-ladder-wall': () => [
    path('M5.5 2.5L5.5 21.5'),
    path('M18.5 2.5L18.5 21.5'),
    path('M5.5 6H18.5M5.5 10.5H18.5M5.5 15H18.5M5.5 19.5H18.5'),
  ],
  'trampoline-mini': (p) => [
    rect(2.5, 15.5, 19, 3, R(1.5, p, 1.5)),
    path('M5 18.5L4 21.5M19 18.5L20 21.5M12 18.5V21.5'),
    round(12, 4.5, 2, p),
    path('M7 4.5L9.5 8H14.5L17 4.5'),
    path('M12 8V10.5L8.5 13M12 10.5L15.5 13'),
  ],
  'stability-disc': () => [
    path('M2.5 11C2.5 7.5 7 6 12 6S21.5 7.5 21.5 11V13.5C21.5 17 17 18.5 12 18.5S2.5 17 2.5 13.5Z'),
    path('M2.5 11C2.5 14.5 7 16 12 16S21.5 14.5 21.5 11'),
    dot(8, 10.5),
    dot(12, 9.5),
    dot(16, 10.5),
    dot(12, 12.5),
  ],
  'wrist-roller': (p) => [
    rect(2.5, 3.5, 19, 4, R(2, p, 2)),
    path('M7 3.5L7 7.5M17 3.5L17 7.5'),
    path('M12 7.5L12 13'),
    round(12, 17, 4, p),
    dot(12, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'parallel-ladder-wall': P(3, ['climb'], press(2, [12, 12.75], 1)),
  'trampoline-mini': P(5, ['bounce'], lift([2, 3, 4], [12, 2.5], 1.2)),
  'stability-disc': P(6, ['wobble'], swing(ALL, [12, 18.5], 7)),
  'wrist-roller': P(5, ['wind'], lift([3, 4], [12, 13], 1.2)),
}

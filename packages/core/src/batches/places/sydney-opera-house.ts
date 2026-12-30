// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sydney-opera-house': 'places',
  'harbour-bridge': 'places',
  uluru: 'places',
  'moai-head': 'places',
  'tiki-statue': 'places',
  'machu-picchu': 'places',
  'chichen-itza': 'places',
  'christ-redeemer': 'places',
  'sugarloaf-mountain': 'places',
  'statue-of-liberty': 'places',
}

export const recipes: Record<string, Recipe> = {
  'sydney-opera-house': () => [
    path('M3 16.5C3.5 12 5.5 9 8.5 7.5C9 11 9 13.5 8 16'),
    path('M8 16C8 10 10.5 5.5 15 3C16.5 7.5 16 12 14 16'),
    path('M14 16C15 12 17.5 9.5 21.5 8.5C21 11.5 20 14 18.5 16.5'),
    path('M2 16.5L22 16.5'),
    path('M2 20C3.7 19 5.3 19 7 20S10.3 21 12 20S15.3 19 17 20S20.3 21 22 20'),
  ],
  'harbour-bridge': () => [
    path('M3 14C6 3 18 3 21 14'),
    path('M5.5 14C8 7 16 7 18.5 14'),
    path('M3 14L21 14'),
    path('M7.5 8.5L7.5 10.86M12 6L12 8.75M16.5 8.5L16.5 10.86'),
    path('M3 10L3 18M21 10L21 18'),
    path('M5 18C6.2 17.2 7.3 17.2 8.5 18S10.8 18.8 12 18S14.3 17.2 15.5 18S17.8 18.8 19 18'),
  ],
  uluru: (p) => [
    path('M2 18C3 14 4 11 6 10C7.5 9.2 8.5 9.8 10 9S13 8.5 14.5 9S17.5 9 18.5 10C20.5 12 21 15 22 18Z'),
    path('M7 12.5C6.5 14.5 6.5 16 6 18M12 11C12.3 13.5 12 15.5 12 18M17 12.5C17.5 14.5 17.5 16 18 18'),
    round(17, 4.5, 2, p),
    path('M2 21L22 21'),
  ],
  'moai-head': () => [
    path('M7.5 2.5L16.5 2.5L17.5 9L6.5 9Z'),
    path('M7 9l-.5 12h11L17 9'),
    path('M12 9L12 15.5L10.5 15.5'),
    path('M9 9L9 10.5L10 10.5M15 9L15 10.5L14 10.5'),
    path('M9 18h6'),
  ],
  'tiki-statue': (p) => [
    rect(6, 3, 12, 18, R(3, p, 6)),
    path('M6 8C8 6.5 10 6.5 12 8C14 6.5 16 6.5 18 8'),
    round(9, 10.5, 1, p),
    round(15, 10.5, 1, p),
    path('M8 15L16 15L16 18.5L8 18.5ZM12 15L12 18.5'),
  ],
  'machu-picchu': () => [
    path('M9 14L13 4L15 5L17.5 10L18.5 14'),
    path('M2 14l4-4 3 4'),
    path('M2 14L22 14M4 17.5L22 17.5M2 21L22 21'),
    path('M6 14L6 17.5M15 17.5L15 21M11 14L11 17.5'),
  ],
  'chichen-itza': () => [
    path('M2 19L4.5 19L4.5 16L7 16L7 13L9 13L9 10L10.5 10'),
    path('M22 19L19.5 19L19.5 16L17 16L17 13L15 13L15 10L13.5 10'),
    path('M9.5 10L9.5 5L14.5 5L14.5 10Z'),
    path('M9.5 5L14.5 5'),
    path('M11 10L11 19M13 10L13 19'),
    path('M2 19L22 19'),
  ],
  'christ-redeemer': (p) => [
    round(12, 4, 2, p),
    path('M10.5 7.5L3 8L3 10.5L10 11L9.5 18L14.5 18L14 11L21 10.5L21 8L13.5 7.5Z'),
    path('M5 22c2-2 3-4 7-4s5 2 7 4'),
  ],
  'sugarloaf-mountain': (p) => [
    path('M9 19C10 11 12 6 15 6S19.5 11 20 19'),
    path('M2.39 19.79C3 16 4.5 14 6.5 14C8 14 9 15 9.5 16'),
    path('M2 3L22 7'),
    rect(6, 6, 4, 3, R(1, p, 1.5)),
    path('M8 4.19L8 6'),
    path('M2 20C3.7 19 5.3 19 7 20S10.3 21 12 20S15.3 19 17 20S20.3 21 22 20'),
  ],
  'statue-of-liberty': (p) => [
    path('M17 7C15.5 6 15.5 4.5 17 2.5C18.5 4.5 18.5 6 17 7Z'),
    path('M15.5 8L18.5 8M17 8L17 12L13 14'),
    round(10, 8.5, 2.5, p),
    path('M7 6L5.5 4.5M10 4.5L10 2.5M13 5.5L14 4M6 8.5L4 8.5'),
    path('M7 21L8.5 12L12.5 12L14.5 21'),
    path('M4 21L19 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sydney-opera-house': P(5, ['bob'], on(4, [12, 20], wave(1, { n: 2, x: 1 }))),
  'harbour-bridge': P(6, ['bob'], on(5, [12, 18], wave(1, { n: 2, x: 1 }))),
  uluru: P(4, ['lift'], lift(2, [17, 4.5], 1)),
  'moai-head': P(5, ['lift'], lift(ALL, [12, 21], 0.8)),
  'tiki-statue': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'machu-picchu': P(4, ['lift'], lift(0, [13.75, 14], 0.8)),
  'chichen-itza': P(6, ['lift'], lift([2, 3], [12, 10], 1)),
  'christ-redeemer': P(3, ['lift'], lift([0, 1], [12, 18], 1)),
  'sugarloaf-mountain': P(6, ['swing'], swing([3, 4], [8, 3.9], 8)),
  'statue-of-liberty': P(6, ['flicker'], flicker(0, [17, 7])),
}

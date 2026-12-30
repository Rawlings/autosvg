// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ventricular-assist-pump': 'medical',
  'heart-stitch': 'medical',
  'compression-stocking': 'medical',
  'blood-pressure-wrist-monitor': 'medical',
  'cardiac-catheter': 'medical',
  'atrium-heart-section': 'medical',
  'treadmill-stress-test': 'medical',
  'pacemaker-lead': 'medical',
  'telemetry-pack': 'medical',
  'arterial-tree': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'ventricular-assist-pump': (p) => [
    path('M9 15C5 12.5 2.5 10.5 2.5 7A3.5 3.5 0 0 1 9 5.5A3.5 3.5 0 0 1 15.5 7C15.5 7.7 15.4 8.3 15.2 8.9'),
    round(16, 14, 4, p),
    dot(16, 14),
    path('M9 15C10 16 11 16.3 12.42 15.79'),
    path('M18.5 17C19.5 18.5 20 19.5 21.5 20'),
  ],
  'heart-stitch': () => [
    path('M12 20.5S3 15.5 3 9A4.8 4.8 0 0 1 12 6.5A4.8 4.8 0 0 1 21 9C21 15.5 12 20.5 12 20.5Z'),
    path('M8 15.5L16 7.5'),
    path('M8.5 12.5L11 15'),
    path('M11 10L13.5 12.5'),
    path('M13.5 7.5L16 10'),
  ],
  'compression-stocking': () => [
    path(
      'M5.5 3L13.5 3C13.5 7 12.5 10 12.5 13L12.5 15L17.5 17.5C19.5 18.5 19 21 17 21L10 21C7 21 6 18.5 7 16C7.5 14.5 7.5 14 7.5 12.5C7.5 9 5.5 7 5.5 3Z',
    ),
    path('M5.8 6L13.3 6'),
    path('M7.5 13.5L12.5 13.5'),
  ],
  'blood-pressure-wrist-monitor': (p) => [
    rect(4.5, 11, 15, 8.5, R(2, p, 4.25)),
    path('M7.5 11L7.5 9C6 8 4.5 6 5.5 5S8 5.5 8.5 6.5L8.5 4.5C8.5 1.8 16.5 1.8 16.5 4.5L16.5 11'),
    path('M10 17.3C9 16.6 8.2 16 8.2 15.1A1 1 0 0 1 10 14.5A1 1 0 0 1 11.8 15.1C11.8 16 11 16.6 10 17.3Z'),
    path('M14 15.5L16.5 15.5'),
    path('M7.5 19.5L7.5 21.5'),
    path('M16.5 19.5L16.5 21.5'),
  ],
  'cardiac-catheter': () => [
    path('M13.5 18.5C8.5 15.5 4.5 12.5 4.5 8A4.2 4.2 0 0 1 12.5 6A4.2 4.2 0 0 1 20.5 8C20.5 12.5 17.5 15.5 13.5 18.5Z'),
    path('M3.5 20.5C7.5 20.5 8.5 16.5 10.5 13.5S13 8 15 9S16.5 12.5 14.5 12.5'),
  ],
  'atrium-heart-section': () => [
    path('M12 20S3 15 3 8.5A4.8 4.8 0 0 1 12 6A4.8 4.8 0 0 1 21 8.5C21 15 12 20 12 20Z'),
    path('M12 6L12 20'),
    path('M3.29 10.5C6 13 9.5 13 12 10.5C14.5 13 18 13 20.71 10.5'),
  ],
  'treadmill-stress-test': (p) => [
    rect(2.5, 17, 16, 3.5, R(1.75, p, 1.75)),
    path('M16.5 17L19.05 7.33'),
    path('M16 6.5L21.5 8'),
    path('M2.5 9L5 9L7 4.5L9.5 12.5L11 9L13.5 9'),
  ],
  'pacemaker-lead': (p) => [
    rect(3, 3.5, 4, 6, R(1, p, 2)),
    path('M5 9.5L5 14.5C5 19 7.5 20.5 10 20.5S13 18.5 13 15.5L13 12C13 9 14 7.5 15.8 7.5S18.5 9 18.5 11L18.5 14'),
    path('M16 17.5L18.5 14L21 17.5'),
  ],
  'telemetry-pack': (p) => [
    rect(5, 10, 14, 11.5, R(2.5, p, 5.75)),
    path('M8 16L9.5 16L11 13L13 18.5L14.5 16L16 16'),
    path('M9 7C10.8 5.5 13.2 5.5 15 7'),
    path('M6.5 4.5C9.7 2.1 14.3 2.1 17.5 4.5'),
  ],
  'arterial-tree': () => [
    path('M12 21.5L12 14.5C12 10 6 10.5 6 6L6 4'),
    path('M12 14.5C12 10 18 10.5 18 6L18 4'),
    path('M7.16 8.84C4.5 9 3 8 2.5 5.5'),
    path('M16.84 8.84C19.5 9 21 8 21.5 5.5'),
    path('M12 14.5L12 8C12 5.5 13 4.5 14.5 3.5'),
    path('M12 9.5C12 7 11 5.5 9.5 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ventricular-assist-pump': P(5, ['beat'], pop(0, [9, 9.39], 0.1), swing([1, 2], [16, 14], 20)),
  'heart-stitch': P(5, ['beat'], pop(ALL, [12, 12.26], 0.1)),
  'compression-stocking': P(3, ['pop'], pop(ALL, [12.14, 12], 0.1)),
  'blood-pressure-wrist-monitor': P(6, ['beat'], pop(2, [10, 15.7], 0.2)),
  'cardiac-catheter': P(2, ['flow'], lift(1, [9.89, 14.64], 1)),
  'atrium-heart-section': P(3, ['beat'], pop(ALL, [12, 11.76], 0.1)),
  'treadmill-stress-test': P(4, ['beat'], pop(3, [8, 8.5], 0.15)),
  'pacemaker-lead': P(3, ['snake'], lift([1, 2], [13, 14], 1)),
  'telemetry-pack': P(4, ['beat'], pop([2, 3], [12, 7], 0.12)),
  'arterial-tree': P(6, ['beat'], pop(ALL, [12, 21.5], 0.05)),
}

import { api, lintSVG, renderIcon, STYLE } from '@autosvg/engine'
import { createRoot } from 'react-dom/client'
import { Router, withBase } from '../../app/router.tsx'
import Showcase from '../Showcase.tsx'

/** What a check found. */
export interface CheckOutcome {
  ok: boolean
  summary: string
  details: string[]
}

/** What a check works on, and how it says how far it is. */
export interface CheckRun {
  /** the vectors in scope */
  names: readonly string[]
  /** report progress and let the page breathe; throws once the run has been abandoned */
  step: (done: number) => Promise<void>
}

export interface QualityCheck {
  id: string
  title: string
  about: string
  run: (context: CheckRun) => Promise<CheckOutcome> | CheckOutcome
}

/** Work through the scope a slice at a time, so the page stays usable however many vectors there are. */
async function inSlices(
  { names, step }: CheckRun,
  size: number,
  work: (slice: readonly string[], start: number) => Promise<void> | void,
): Promise<void> {
  for (let start = 0; start < names.length; start += size) {
    await step(start)
    await work(names.slice(start, start + size), start)
  }
  await step(names.length)
}

const count = (n: number): string => n.toLocaleString('en')

// Each check returns { ok, summary, details[] }. They run in the page, against the real vectors.
export const CHECKS: QualityCheck[] = [
  {
    id: 'rules',
    title: 'Spec rules',
    about: 'Grid, stroke, shapes, detail budget, as the current style draws every vector.',
    run: async (context) => {
      const bad: string[] = []
      await inSlices(context, 50, async (slice) => {
        await api.ensure(slice)
        for (const name of slice) {
          const r = lintSVG(renderIcon(name, STYLE, { inline: true })).filter((x) => x.status !== 'pass')
          if (r.length) bad.push(`${name}: ${r.map((x) => x.label).join('; ')}`)
        }
      })
      const total = count(context.names.length)
      return {
        ok: !bad.length,
        summary: bad.length ? `${count(bad.length)} of ${total} vectors have findings` : `All ${total} vectors pass`,
        details: bad,
      }
    },
  },
  {
    id: 'audit',
    title: 'Set consistency',
    about: 'Measures every vector: gaps, centring, kinks, loose ends and size against the median of its neighbours.',
    run: async (context) => {
      const flagged: string[] = []
      const small: string[] = []
      const centre: string[] = []
      let ink = 0
      let extent = 0
      let deliberate = 0
      // each slice is measured against its own median: vectors that sit together in the library belong together
      await inSlices(context, 200, async (slice) => {
        const a = await api.audit(slice)
        flagged.push(...a.flagged)
        ink += a.medianInk * slice.length
        extent += a.medianExtent * slice.length
        deliberate = Object.values(a.deliberate).reduce((n, o) => n + Object.keys(o).length, 0)
        small.splice(0, small.length, ...Object.keys(a.deliberate.small))
        centre.splice(0, centre.length, ...Object.keys(a.deliberate.centre))
      })
      const n = context.names.length || 1
      return {
        ok: !flagged.length,
        summary: `${count(context.names.length)} vectors, median ink ${(ink / n).toFixed(1)}%, median extent ${(extent / n).toFixed(1)}, ${deliberate} deliberate exceptions (${[...small, ...centre].join(', ')})`,
        details: flagged,
      }
    },
  },
  {
    id: 'recipes',
    title: 'Recipes in sync',
    about: 'Every recipe must reproduce its saved vector at the default settings.',
    run: async (context) => {
      const stale: string[] = []
      let recipes = 0
      await inSlices(context, 50, async (slice) => {
        const r = await api.recipeStatus(slice)
        recipes += r.recipes
        stale.push(...Object.entries(r.stale).map(([n, why]) => `${n}: ${why}`))
      })
      return {
        ok: !stale.length,
        summary: stale.length
          ? `${count(stale.length)} stale of ${count(recipes)}`
          : `${count(recipes)} recipes match their files`,
        details: stale,
      }
    },
  },
  {
    id: 'coverage',
    title: 'Radius and curve coverage',
    about: 'Vectors with rounded corners or circles must respond to the radius and curve settings.',
    run: async (context) => {
      const miss: string[] = []
      let responsive = 0
      let noFeatures = 0
      let exempt = 0
      await inSlices(context, 25, async (slice) => {
        const c = await api.coverage(slice)
        responsive += c.responsive
        noFeatures += c.noFeatures
        exempt += Object.keys(c.exempt).length
        miss.push(...Object.entries(c.missing).map(([n, why]) => `${n}: ${why}`))
      })
      return {
        ok: !miss.length,
        summary: miss.length
          ? `${count(miss.length)} vectors ignore the settings`
          : `${count(responsive)} respond, ${count(noFeatures)} have nothing to round, ${count(exempt)} exempt`,
        details: miss,
      }
    },
  },
  {
    id: 'poses',
    title: 'Poses',
    about:
      'Valid data and XML, identical at rest, every channel visibly moves the vector, pivots sit on their parts, nothing leaves the canvas up to 1.25.',
    run: async (context) => {
      const bad: string[] = []
      let posed = 0
      let bytes = 0
      let thinSecond = 0
      await inSlices(context, 10, async (slice) => {
        const r = await api.poseLint(slice)
        posed += r.posed
        bytes += r.avgBytes * r.posed
        thinSecond += Object.keys(r.notes).length
        bad.push(...Object.entries(r.issues).map(([n, list]) => `${n}: ${list.join('; ')}`))
      })
      const total = count(context.names.length)
      return {
        ok: !bad.length,
        summary: `${bad.length ? `${count(bad.length)} of ${total} vectors have issues` : `All ${total} pass`}, ${posed ? Math.round(bytes / posed) : 0} bytes of pose data per vector${thinSecond ? `, ${count(thinSecond)} vectors have a plain second gesture` : ''}`,
        details: bad,
      }
    },
  },
  {
    id: 'perf',
    title: 'Performance',
    about:
      'What the vectors cost the browser: restyling when a pose number changes (all together and one alone), drawing from recipes, and the weight of the pose data, against budgets. A large scope is sampled.',
    run: async ({ names }) => {
      const r = await api.perfAudit(names)
      const s = r.set
      return {
        ok: r.ok,
        summary: `${s.recalcUsPerShape} µs per posed shape (${s.recalcMsAll} ms for ${s.posedShapes}), one vector at most ${s.oneVectorRecalcMsMax} ms, recipe draw at most ${s.renderMsMax} ms, ${s.poseBytesAvg} bytes of pose data per vector, stylesheet ${(s.stylesheetBytes / 1024).toFixed(1)} KB`,
        details: [`slowest to restyle: ${r.slowest.join(', ')}`, ...r.flagged],
      }
    },
  },
  {
    id: 'morph',
    title: 'Morph',
    about:
      'Every vector is morphed into the next one, round the whole scope: both ends of every stroke must have the same commands (what CSS needs to interpolate), stay on the canvas, and be cheap to plan.',
    run: async (context) => {
      const { names } = context
      const flagged: string[] = []
      let pairs = 0
      let rough = 0
      let ms = 0
      let slowest = 0
      await inSlices(context, 20, async (slice, start) => {
        const list = slice.map((n, i): [string, string] => [n, names[(start + i + 1) % names.length] ?? n])
        const r = await api.morphAudit(list)
        pairs += r.stats.pairs
        rough += r.stats.rough
        ms += r.stats.avgMs * r.stats.pairs
        slowest = Math.max(slowest, r.stats.slowestMs)
        flagged.push(...r.flagged)
      })
      return {
        ok: !flagged.length,
        summary: `${count(pairs)} pairs, ${(ms / (pairs || 1)).toFixed(2)} ms each on average (slowest ${slowest} ms), ${count(rough)} rough (a plain swap suits those better)`,
        details: flagged,
      }
    },
  },
  {
    id: 'a11y',
    title: 'Accessibility',
    about:
      'The Showcase is rendered off screen and audited: vectors hidden or labelled, every control named, switches, checkboxes and radios say whether they are on, targets at least 24 px, reduced motion honoured.',
    run: async () => {
      const host = document.createElement('div')
      host.style.cssText = 'position:absolute;left:-10000px;top:0;width:1100px'
      document.body.append(host)
      const root = createRoot(host)
      root.render(
        <Router>
          <Showcase />
        </Router>,
      )
      await new Promise((resolve) => setTimeout(resolve, 1500))
      const r = api.a11yAudit(host)
      root.unmount()
      host.remove()
      const s = r.stats
      return {
        ok: r.ok,
        summary: `${s.vectors} vectors (${s.decorative} decorative, ${s.labelled} labelled) in ${s.controls} controls, ${s.tooSmall} under 24 px, reduced motion ${s.reducedMotion ? 'handled' : 'not handled'}`,
        details: r.flagged,
      }
    },
  },
  {
    id: 'phone',
    title: 'Phone width',
    about: 'Every page is opened in a 375 px wide frame and checked for anything that makes it scroll sideways.',
    run: async () => {
      const routes = ['/', '/?vector=cloud', '/studio/bell', '/showcase', '/quality']
      const bad: string[] = []
      for (const route of routes) {
        const frame = document.createElement('iframe')
        frame.style.cssText = 'position:absolute;left:-10000px;top:0;width:375px;height:800px;border:0'
        frame.src = withBase(route)
        document.body.append(frame)
        await new Promise((res) => frame.addEventListener('load', res, { once: true }))
        await new Promise((res) => setTimeout(res, 900))
        const doc = frame.contentDocument
        if (!doc) throw new Error(`cannot read ${route}`)
        const wide = doc.documentElement.scrollWidth > 376
        if (wide) {
          const over = [...doc.querySelectorAll('main *')]
            .filter((e) => e.getBoundingClientRect().right > 376 && !e.closest('.film ul, .sc-driver, .code, .source'))
            .slice(0, 3)
            .map((e) => `${e.localName}.${String(e.className).split(' ')[0]}`)
          bad.push(`${route}: ${doc.documentElement.scrollWidth}px wide${over.length ? ` (${over.join(', ')})` : ''}`)
        }
        frame.remove()
      }
      return {
        ok: !bad.length,
        summary: bad.length
          ? `${bad.length} of ${routes.length} pages scroll sideways`
          : `${routes.length} pages fit in 375 px`,
        details: bad,
      }
    },
  },
]

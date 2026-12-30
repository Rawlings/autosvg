<p align="center">
  <a href="https://rawlings.github.io/autosvg/">
    <img src="docs/hero.svg" alt="autosvg: an agentic suite for producing vectors" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://rawlings.github.io/autosvg/"><img alt="Live demo" src="https://img.shields.io/badge/LIVE%20DEMO-open%20the%20studio-f5f5f5?style=for-the-badge&labelColor=0a0a0a"></a>
</p>

<p align="center">
  <a href="https://github.com/Rawlings/autosvg/actions/workflows/deploy.yml"><img alt="Deploy" src="https://img.shields.io/github/actions/workflow/status/Rawlings/autosvg/deploy.yml?branch=main&style=flat-square&label=deploy&labelColor=0a0a0a&color=525252"></a>
  <img alt="10,000+ vectors" src="https://img.shields.io/badge/vectors-10%2C000%2B-525252?style=flat-square&labelColor=0a0a0a">
  <img alt="46 categories" src="https://img.shields.io/badge/categories-46-525252?style=flat-square&labelColor=0a0a0a">
  <img alt="Agent ready" src="https://img.shields.io/badge/agent--ready-MCP%20%2B%20JS%20API-525252?style=flat-square&labelColor=0a0a0a">
  <img alt="Motion in pure CSS" src="https://img.shields.io/badge/motion-pure%20CSS-525252?style=flat-square&labelColor=0a0a0a">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-525252?style=flat-square&labelColor=0a0a0a">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/Rawlings/autosvg?style=flat-square&labelColor=0a0a0a&color=525252"></a>
  <a href="https://github.com/Rawlings/autosvg/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/Rawlings/autosvg?style=flat-square&labelColor=0a0a0a&color=525252"></a>
</p>

<h3 align="center">An agentic suite for producing vectors.</h3>

<p align="center">
  Give an AI agent a canvas, a ruler and a pair of eyes, and it draws vectors that hold up at 16 pixels.<br>
  Every one measured, checked, looked at and fixed before it ships.
</p>

---

## Agents can write SVG. They just can't see it.

Ask a model for an icon and you get path data and a prayer. Maybe it is centred. Maybe two strokes touch at 16px and turn to mud. Nobody checked, because nothing was there to check.

**autosvg closes the loop.** It hands the agent a real 24 × 24 canvas and everything a designer would use on it:

<table>
  <tr>
    <td width="25%"><b>1. Draw</b><br>Parametric recipes and geometry helpers, so corners, circles and symmetry come out exact instead of approximate.</td>
    <td width="25%"><b>2. Measure</b><br>Bounds, centring, grid, cramped gaps, loose ends and near-copies of existing vectors, found in under a second.</td>
    <td width="25%"><b>3. Look</b><br>A headless browser renders the vector at 16, 24 and 48 px next to its neighbours, and plays its motion frame by frame.</td>
    <td width="25%"><b>4. Fix</b><br>The agent reads what the checks and its own eyes found, redraws, and goes round again until it is good.</td>
  </tr>
</table>

Humans get the same tools in the browser. Agents get them as an [MCP server](tools/src/mcp.ts) and a live JavaScript API. Same canvas, same checks, same standard.

## What you get

**Over 10,000 vectors in 46 categories.** From interface, devices and shopping to medicine, transport, industry and science: a set that is already organised the way a shop catalogue is, with room to grow. [See the map.](STRUCTURE.md)

**Vectors that move, with no animation code.** Every vector carries its own choreography. Bells ring, lids hinge, a microphone mutes, a cloud uploads then finishes. It is all driven by two CSS numbers, so a hover, a scroll or a click is the whole integration. Further names are simply the same vector in a state.

**One vector into any other.** Morph a sun into a moon, a menu into a cross, or anything into anything, shape to shape.

**A look you can change in one place.** Stroke weight, corner radius, squircles, caps, joins and a colour, applied across the library, the previews and the 3D view at once.

**A showcase that shows off.** Pick a vector and watch it turn in real 3D, sit in real places, and wear dozens of styles grouped by industry: finance, games, health, food, sport and more. All from the one plain SVG.

**Quality you can audit.** A page that judges the whole set: geometry, motion, accessibility, performance. Not a promise, a report.

**Plain SVG out.** Export every vector as a static SVG, a sprite or a manifest for anything that cannot run CSS: design tools, `<img>` tags, masks.

## Try it

**Open the [live demo](https://rawlings.github.io/autosvg/)**, or run it yourself:

```bash
pnpm install
pnpm dev
```

Four pages: **Library** to browse and play with every vector, **Studio** to draw on the canvas with keylines and live checks, **Showcase** for the 3D and the styles, **Quality** for the whole-set audit.

## Make new vectors

Open the repo in Claude Code and ask for the names you want, for example "add icons for guitar, submarine and mitten". The [vector-craft skill](.claude/skills/vector-craft/SKILL.md) takes it from there:

1. **Draw.** A small agent writes a few lines per icon. The tool fills in the code, repairs the mechanical faults (centring, grid, open paths) and shows it beside relatives from the set.
2. **Review.** One agent names each icon without being told what it is; another compares them with the set.
3. **Fix.** Only the rejected ones are redrawn, with more effort.

Ten icons took about 3 minutes and $0.37 at API list prices in one test run; yours will vary. Expect some to need a human eye: check them at 16 px before you keep them.

## Use a vector

```html
<autosvg name="bell"></autosvg>
<autosvg name="mic" state="off"></autosvg>
```

That is a ringing, mutable microphone and a bell, themed by CSS variables and following your text colour. The full guide, with motion, state, morphing and export, is in [docs/USAGE.md](docs/USAGE.md).

> Motion and state use modern CSS (Chrome and Edge 133+). Elsewhere the vectors are shown still. The packages are not on npm yet, so for now you use it from this repo.

## Built for agents, by agents

- [AGENTS.md](AGENTS.md): how an AI agent works in this repo
- [SPEC.md](SPEC.md): the rules every vector has to pass
- [STRUCTURE.md](STRUCTURE.md): how the set is organised, and where the next vectors are needed
- [NAMING.md](NAMING.md): how vectors, folders and files are named, and how to make many at once
- [docs/USAGE.md](docs/USAGE.md): loading it, driving it, exporting it, working on it

## License

[MIT](LICENSE)

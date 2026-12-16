import { Layer } from "#engine/core/layer"
import { GraphicsContext } from "#engine/core/rasterizer"
import { Renderer } from "#engine/core/renderer"
import { Surface } from "#engine/core/surface"
import type { Viewport } from "#engine/core/viewport"
import { Color } from "#engine/lib/color"
import { CanvasPresenter } from "#engine/platform/browser/canvas-presenter"
import * as Performance from "#lib/performance"
import { createFractalLayer } from "./layers/fractal"
import * as models from "./models"

const presenter = new CanvasPresenter(document.getElementById("canvas") as HTMLCanvasElement)

export const viewport: Viewport = {
	width: 800,
	height: 600,
}

const renderer = new Renderer(viewport, presenter)

Performance.start("fractal")
const fractalLayer = createFractalLayer(models.Z3, 10)
Performance.stop("fractal")

Performance.start("rect")
const testSurface = new Surface(100, 100)
const graphics = new GraphicsContext(testSurface)
graphics.fillRect({ x: 10, y: 20, width: 60, height: 40 }, Color.CYAN)
graphics.strokeRect({ x: 10, y: 20, width: 60, height: 30 }, 2, Color.RED)
console.log(testSurface)
const testLayer = new Layer(testSurface, 0, 0, { zIndex: 1, opacity: 1 })
Performance.stop("rect")

renderer.render([fractalLayer, testLayer])

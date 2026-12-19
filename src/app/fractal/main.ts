import { GraphicsContext } from "#engine/core/graphics"
import { InputManager } from "#engine/core/input/manager"
import { PointerState } from "#engine/core/input/pointer"
import { Renderer } from "#engine/core/renderer"
import { Surface } from "#engine/core/surface"
import type { Viewport } from "#engine/core/viewport"
import { Color } from "#engine/lib/color"
import { CanvasPresenter } from "#engine/platform/browser/canvas-presenter"
import { BrowserInput } from "#engine/platform/browser/input-event"
import { createFractalLayer } from "./layers/fractal"
import { createUI } from "./layers/ui"

const canvas = document.getElementById("canvas") as HTMLCanvasElement

const presenter = new CanvasPresenter(canvas)

export const viewport: Viewport = {
	width: 800,
	height: 600,
}

const renderer = new Renderer(viewport, presenter)

// const fractalLayer = createFractalLayer(models.Z3, 5)
const fractalLayer = createFractalLayer()

const input = new InputManager()
new BrowserInput(input, canvas)

const ui = createUI()
// let previousTime = performance.now()
function frame(_time: number) {
	// const _deltaTime = (time - previousTime) / 1000
	// previousTime = time
	// console.log(_deltaTime)

	input.beginFrame()

	ui.processEvents(input.events)
	ui.render()

	const testSurface = new Surface(800, 600)
	const graphics = new GraphicsContext(testSurface)
	if (input.pointer.isDown(PointerState.LEFT)) {
		graphics.fillRect(
			{
				x: Math.floor(input.pointer.position.x),
				y: Math.floor(input.pointer.position.y),
				width: 50,
				height: 50,
			},
			Color.CYAN,
		)
		graphics.strokeRect(
			{
				x: Math.floor(input.pointer.position.x),
				y: Math.floor(input.pointer.position.y),
				width: 50,
				height: 50,
			},
			2,
			Color.RED,
		)
	}

	// const _testLayer = new Layer(testSurface, 0, 0, { zIndex: 1, opacity: 1 })
	// renderer.render([fractalLayer, testLayer, ui.layer])
	renderer.render([fractalLayer])

	requestAnimationFrame(frame)
}

requestAnimationFrame(frame)

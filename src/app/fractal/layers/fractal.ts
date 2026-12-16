import { Layer } from "#engine/core/layer"
import { Surface } from "#engine/core/surface"
import { Complex } from "../complex"
import { approximate, getNearest, type ComputePreset } from "../compute"
import { viewport } from "../main"

const planeWidth = 8
const planeHeight = 6

function viewToCoord(vx: number, vy: number): [number, number] {
	return [(vx / viewport.width - 0.5) * planeWidth, (vy / viewport.height - 0.5) * planeHeight]
}

export function createFractalLayer(preset: ComputePreset, order: number): Layer {
	const surface = new Surface(viewport.width, viewport.height)

	const approx = approximate(preset.f, preset.df)(order)
	const nearest = getNearest(preset.solutions)

	for (let vy = 0; vy < viewport.height; vy++) {
		for (let vx = 0; vx < viewport.width; vx++) {
			const offset = (vy * viewport.width + vx) * 4
			const [x, y] = viewToCoord(vx, vy)
			const index = nearest(approx(new Complex(x, y)))
			surface.pixels[offset + index] = 255
			surface.pixels[offset + 3] = 255
		}
	}

	const layer = new Layer(surface, 0, 0)

	return layer
}

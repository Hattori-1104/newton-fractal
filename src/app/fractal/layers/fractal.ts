import { Layer } from "#engine/core/layer"
import { Surface } from "#engine/core/surface"
import { Complex } from "../complex"
import { prepareNearestGetter } from "../compute"
import { viewport } from "../main"
import { Z3 } from "../models"

const planeWidth = 8
const planeHeight = 6

function viewToCoord(vx: number, vy: number): [number, number] {
	return [(vx / viewport.width - 0.5) * planeWidth, (vy / viewport.height - 0.5) * planeHeight]
}

export function createFractalLayer(): Layer {
	const surface = new Surface(viewport.width, viewport.height)

	for (let vy = 0; vy < viewport.height; vy++) {
		for (let vx = 0; vx < viewport.width; vx++) {
			const offset = (vy * viewport.width + vx) * 4
			const [x, y] = viewToCoord(vx, vy)
			surface.pixels.set(color(new Complex(x, y)), offset)
		}
	}

	const layer = new Layer(surface, 0, 0)

	return layer
}

const epsilon = 1e-2
const maxIterations = 100
const decay = 0.04

const relaxation = new Complex(0.5, 0.5)

const { f, df, solutions } = Z3

const recurrence = (z: Complex) => z.sub(relaxation.mul(f(z).div(df(z))))

const getNearest = prepareNearestGetter(solutions)

const colors = [
	[0, 255, 128],
	[0, 255, 255],
	[64, 128, 255],
] as const

function color(z_0: Complex): readonly [number, number, number, number] {
	let z = z_0
	let last_z = z
	for (let i = 0; i < maxIterations; i++) {
		z = recurrence(last_z)
		const [nearestIndex, nearestSolution] = getNearest(z)
		const last_distance = nearestSolution.sub(last_z).abs()
		const distance = nearestSolution.sub(z).abs()

		if (distance < epsilon) {
			const c = colors[nearestIndex]
			if (c) return [...c, 255 * Math.pow(Math.E, -decay * neu(distance, last_distance, i + 1))]
			return [0, 0, 0, 255]
		}
		last_z = z
	}

	return [0, 0, 0, 0]
}

function neu(distance: number, lastDistance: number, n: number) {
	return n - 1 + Math.log(lastDistance / epsilon) / Math.log(lastDistance / distance)
}

import type { Color } from "#engine/lib/color"
import { intersectRect, type Rect } from "#engine/lib/rect"
import type { Surface } from "./surface"

export class GraphicsContext {
	readonly surface: Surface
	constructor(surface: Surface) {
		this.surface = surface
	}

	fillRect(rect: Rect, color: Color) {
		const intersection = intersectRect(rect, {
			x: 0,
			y: 0,
			width: this.surface.width,
			height: this.surface.height,
		})

		if (!intersection) return

		for (let y = intersection.y; y < intersection.y + intersection.height; y++) {
			for (let x = intersection.x; x < intersection.x + intersection.width; x++) {
				this.surface.putPixel(x, y, color)
			}
		}
	}

	strokeRect(rect: Rect, strokeWidth: number, color: Color) {
		const intersection = intersectRect(rect, {
			x: 0,
			y: 0,
			width: this.surface.width,
			height: this.surface.height,
		})

		if (!intersection) return

		for (let y = 0; y < intersection.height; y++) {
			for (let x = 0; x < intersection.width; x++) {
				if (
					y < strokeWidth ||
					y >= rect.height - strokeWidth ||
					x < strokeWidth ||
					x >= rect.width - strokeWidth
				) {
					this.surface.putPixel(x + intersection.x, y + intersection.y, color)
				}
			}
		}
	}
}

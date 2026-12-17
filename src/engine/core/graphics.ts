import type { Color } from "#engine/lib/color"
import { intersectRect, type Rect } from "#engine/lib/rect"
import * as Rasterizer from "./rasterizer"
import type { Surface } from "./surface"

interface GraphicsState {
	offsetX: number
	offsetY: number
	clip: Rect | null
}

export class GraphicsContext {
	readonly surface: Surface

	private state: GraphicsState
	private readonly stack: GraphicsState[] = []

	constructor(surface: Surface) {
		this.surface = surface

		this.state = {
			offsetX: 0,
			offsetY: 0,
			clip: {
				x: 0,
				y: 0,
				width: surface.width,
				height: surface.height,
			},
		}
	}

	save(): void {
		this.stack.push({
			...this.state,
			clip: this.state.clip ? { ...this.state.clip } : null,
		})
	}

	restore(): void {
		const state = this.stack.pop()

		if (state) this.state = state
	}

	translate(x: number, y: number): void {
		this.state.offsetX += x
		this.state.offsetY += y
	}

	clipRect(rect: Rect): void {
		if (!this.state.clip) return

		this.state.clip = intersectRect(this.state.clip, this.transformRect(rect))
	}

	private transformRect(rect: Rect): Rect {
		return {
			...rect,
			x: rect.x + this.state.offsetX,
			y: rect.y + this.state.offsetY,
		}
	}

	fillRect(rect: Rect, color: Color): void {
		if (!this.state.clip) return

		Rasterizer.fillRect(this.surface, this.transformRect(rect), color, this.state.clip)
	}

	strokeRect(rect: Rect, strokeWidth: number, color: Color): void {
		if (!this.state.clip) return

		Rasterizer.strokeRect(
			this.surface,
			this.transformRect(rect),
			strokeWidth,
			color,
			this.state.clip,
		)
	}
}

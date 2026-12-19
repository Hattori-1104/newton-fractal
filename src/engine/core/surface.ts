import { Color } from "#engine/lib/color"
import { intersectRect, type Rect } from "#engine/lib/rect"

export class Surface {
	public readonly pixels: Uint8ClampedArray<ArrayBuffer>
	public readonly width: number
	public readonly height: number

	constructor(width: number, height: number) {
		this.pixels = new Uint8ClampedArray(width * height * 4)
		this.width = width
		this.height = height
	}
	clear() {
		this.pixels.fill(0)
	}

	get bounds(): Rect {
		return {
			x: 0,
			y: 0,
			width: this.width,
			height: this.height,
		}
	}

	putPixel(x: number, y: number, color: Color): void {
		if (x < 0 || x >= this.width || y < 0 || y >= this.height) throw new Error("Out of range")

		const offset = (y * this.width + x) * 4

		this.pixels.set([color.r, color.g, color.b, color.a], offset)
	}

	getPixel(x: number, y: number): Color {
		if (x < 0 || x >= this.width || y < 0 || y >= this.height) throw new Error("Out of range")
		const offset = (y * this.width + x) * 4
		return Color.rgba(
			this.pixels[offset]!,
			this.pixels[offset + 1]!,
			this.pixels[offset + 2]!,
			this.pixels[offset + 3]!,
		)
	}
}

export function blend(target: Surface, source: Surface, x: number, y: number, opacity = 1.0): void {
	const intersection = intersectRect(
		{ x: 0, y: 0, width: target.width, height: target.height },
		{ x, y, width: source.width, height: source.height },
	)
	if (!intersection) return

	for (let dy = 0; dy < intersection.height; dy++) {
		for (let dx = 0; dx < intersection.width; dx++) {
			const sColor = source.getPixel(dx, dy)
			if (opacity === 1 && sColor.isOpaque) {
				target.putPixel(x + dx, y + dy, source.getPixel(dx, dy))
			} else if (opacity === 0 || sColor.isTransparent) {
				continue
			} else {
				target.putPixel(
					x + dx,
					y + dy,
					Color.blend(target.getPixel(x + dx, y + dy), source.getPixel(dx, dy), opacity),
				)
			}
		}
	}
}

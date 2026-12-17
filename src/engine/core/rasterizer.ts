import type { Color } from "#engine/lib/color"
import { intersectRect, type Rect } from "#engine/lib/rect"
import type { Surface } from "./surface"

function getDrawRegion(surface: Surface, rect: Rect, clip?: Rect): Rect | null {
	const region = intersectRect(rect, surface.bounds)

	if (!region) return null

	return clip ? intersectRect(region, clip) : region
}

export function fillRect(surface: Surface, rect: Rect, color: Color, clip?: Rect): void {
	const region = getDrawRegion(surface, rect, clip)

	if (!region) return

	for (let y = region.y; y < region.y + region.height; y++) {
		for (let x = region.x; x < region.x + region.width; x++) {
			surface.putPixel(x, y, color)
		}
	}
}

export function strokeRect(
	surface: Surface,
	rect: Rect,
	strokeWidth: number,
	color: Color,
	clip?: Rect,
): void {
	if (strokeWidth <= 0) return

	const region = getDrawRegion(surface, rect, clip)

	if (!region) return

	for (let y = region.y; y < region.y + region.height; y++) {
		for (let x = region.x; x < region.x + region.width; x++) {
			const localX = x - rect.x
			const localY = y - rect.y

			if (
				localY < strokeWidth ||
				localY >= rect.height - strokeWidth ||
				localX < strokeWidth ||
				localX >= rect.width - strokeWidth
			) {
				surface.putPixel(x, y, color)
			}
		}
	}
}

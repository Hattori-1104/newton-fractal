import { GraphicsContext } from "../graphics"
import type { UIElement } from "./element"

export function paintTree(element: UIElement, graphics: GraphicsContext): void {
	if (!element.visible) return

	graphics.save()

	try {
		graphics.translate(element.x, element.y)
		graphics.clipRect(element.localBounds)

		element.paint(graphics)

		for (const child of element.children) {
			paintTree(child, graphics)
		}
	} finally {
		graphics.restore()
	}
}

import type { UIElement } from "../element"

export function hitTest(element: UIElement, x: number, y: number): UIElement | null {
	if (!element.visible || !element.enabled) return null

	const localX = x - element.x
	const localY = y - element.y

	if (localX < 0 || localY < 0 || localX >= element.width || localY >= element.height) {
		return null
	}

	for (const child of element.children.toReversed()) {
		const target = hitTest(child, localX, localY)

		if (target) return target
	}

	return element
}

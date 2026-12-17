import type { GraphicsContext } from "#engine/core/graphics"
import { Color } from "#engine/lib/color"
import { UIElement } from "../element"

export class Panel extends UIElement {
	backgroundColor = Color.fromHex("#eee")
	borderColor = Color.fromHex("#999")
	borderWidth = 1

	paint(graphics: GraphicsContext): void {
		graphics.fillRect(this.localBounds, this.backgroundColor)

		graphics.strokeRect(this.localBounds, this.borderWidth, this.borderColor)
	}
}

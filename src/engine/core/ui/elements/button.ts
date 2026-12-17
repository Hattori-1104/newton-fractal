import type { GraphicsContext } from "#engine/core/graphics"
import { Color } from "#engine/lib/color"
import { UIElement } from "../element"
import type { UIPointerEvent } from "../events"

export interface ButtonStyle {
	backgroundColor: Color
	hoverColor: Color
	pressedColor: Color
	disabledColor: Color
	borderColor: Color
	borderWidth: number
}

export const DEFAULT_BUTTON_STYLE: Readonly<ButtonStyle> = {
	backgroundColor: Color.fromHex("#5378b7"),
	hoverColor: Color.fromHex("#799ce0"),
	pressedColor: Color.fromHex("#304b75"),
	disabledColor: Color.fromHex("#858b96"),
	borderColor: Color.fromHex("#304b75"),
	borderWidth: 1,
}

export class Button extends UIElement {
	private hovered = false
	private pressed = false

	readonly style: ButtonStyle

	onClick?: (event: UIPointerEvent) => void

	constructor(style: Partial<ButtonStyle> = {}) {
		super()

		this.style = {
			...DEFAULT_BUTTON_STYLE,
			...style,
		}
	}

	override handleEvent(event: UIPointerEvent): void {
		switch (event.type) {
			case "pointerenter":
				this.hovered = this.enabled
				break

			case "pointerleave":
				this.hovered = false
				break

			case "pointerdown":
				if (this.enabled && event.button === 0) {
					this.pressed = true
				}
				break

			case "pointerup":
				if (event.button === 0) {
					this.pressed = false
				}
				break

			case "pointercancel":
				this.pressed = false
				this.hovered = false
				break

			case "click":
				if (this.enabled && event.button === 0) {
					this.onClick?.(event)
				}
				break
		}
	}

	private get backgroundColor(): Color {
		if (!this.enabled) {
			return this.style.disabledColor
		}

		if (this.pressed && this.hovered) {
			return this.style.pressedColor
		}

		if (this.hovered) {
			return this.style.hoverColor
		}

		return this.style.backgroundColor
	}

	override paint(graphics: GraphicsContext): void {
		graphics.fillRect(this.localBounds, this.backgroundColor)

		if (this.style.borderWidth > 0) {
			graphics.strokeRect(this.localBounds, this.style.borderWidth, this.style.borderColor)
		}
	}
}

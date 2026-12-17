import { type InputEvent, type PointerInputEvent } from "#engine/core/input/events"
import type { UIPointerEventType } from "."
import type { UIElement } from "../element"
import { hitTest } from "./hit-test"

export class UIEventDispatcher {
	private hoveredElement: UIElement | null = null
	private pressedElement: UIElement | null = null

	private readonly root: UIElement

	constructor(root: UIElement) {
		this.root = root
	}

	dispatch(event: InputEvent): void {
		switch (event.type) {
			case "pointermove": {
				const target = hitTest(this.root, event.position.x, event.position.y)
				this.updateHover(target, event)

				if (target) {
					this.emit(target, "pointermove", event)
				}
				break
			}
			case "pointerdown": {
				if (event.button !== 0) break
				const target = hitTest(this.root, event.position.x, event.position.y)
				this.pressedElement = target
				if (target) {
					this.emit(target, "pointerdown", event)
				}
				break
			}

			case "pointerup": {
				if (event.button !== 0) break
				const previous = this.pressedElement
				const target = hitTest(this.root, event.position.x, event.position.y)
				this.pressedElement = null
				if (previous) {
					this.emit(previous, "pointerup", event)
					if (previous === target) {
						this.emit(previous, "click", event)
					}
				} else if (target) {
					this.emit(target, "pointerup", event)
				}
				break
			}
		}
	}

	private updateHover(target: UIElement | null, event: PointerInputEvent): void {
		const previous = this.hoveredElement

		if (previous === target) return

		this.hoveredElement = target

		if (previous) {
			this.emit(previous, "pointerleave", event)
		}

		if (target) {
			this.emit(target, "pointerenter", event)
		}
	}

	private emit(element: UIElement, type: UIPointerEventType, event: PointerInputEvent) {
		const globalPosition = element.globalPosition
		element.handleEvent({
			type,
			target: element,
			position: {
				x: event.position.x,
				y: event.position.y,
			},
			localPosition: {
				x: event.position.x - globalPosition.x,
				y: event.position.y - globalPosition.y,
			},
			button: event.button,
			buttons: event.buttons,
		})
	}
}

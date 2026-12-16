import type { InputEvent } from "./events"
import { KeyboardState } from "./keyboard"
import { PointerState } from "./pointer"

export class InputManager {
	readonly keyboard = new KeyboardState()
	readonly pointer = new PointerState()

	private queue: InputEvent[] = []
	private frameEvents: InputEvent[] = []

	get events(): readonly InputEvent[] {
		return this.frameEvents
	}

	enqueue(event: InputEvent) {
		this.queue.push(event)
	}

	beginFrame() {
		this.keyboard.beginFrame()
		this.pointer.beginFrame()

		this.frameEvents = this.queue
		this.queue = []

		for (const event of this.frameEvents) {
			switch (event.type) {
				case "keydown":
				case "keyup":
					this.keyboard.handleEvent(event)
					break
				case "pointerdown":
				case "pointerup":
				case "pointermove":
					this.pointer.handleEvent(event)
					break
				case "pointercancel":
					this.pointer.reset()
					break
				case "blur":
					this.keyboard.reset()
					this.pointer.reset()
					break
			}
		}
	}
}

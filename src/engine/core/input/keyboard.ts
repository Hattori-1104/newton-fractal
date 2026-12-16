import type { KeyboardInputEvent } from "./events"

export class KeyboardState {
	private readonly down = new Set<string>()
	private readonly pressed = new Set<string>()
	private readonly released = new Set<string>()

	isDown(code: string): boolean {
		return this.down.has(code)
	}

	isPressed(code: string): boolean {
		return this.pressed.has(code)
	}

	isReleased(code: string): boolean {
		return this.released.has(code)
	}

	handleEvent(event: KeyboardInputEvent) {
		const { code, type } = event

		if (type === "keydown") {
			if (!this.down.has(code)) {
				this.pressed.add(code)
			}
			this.down.add(code)
		} else {
			if (this.down.delete(code)) {
				this.released.add(code)
			}
		}
	}

	beginFrame() {
		this.pressed.clear()
		this.released.clear()
	}

	reset() {
		for (const code of this.down) {
			this.released.add(code)
		}
		this.down.clear()
	}
}

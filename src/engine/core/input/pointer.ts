import type { Point } from "#engine/lib/point"
import type { PointerInputEvent } from "./events"

export class PointerState {
	private _position: Point = { x: 0, y: 0 }
	private _delta: Point = { x: 0, y: 0 }

	private buttons = 0
	private pressed = 0
	private released = 0

	private hasPosition = false

	static LEFT = 1
	static RIGHT = 2

	get position(): Point {
		return { ...this._position }
	}

	get delta(): Point {
		return { ...this._delta }
	}

	isDown(button: number): boolean {
		return (this.buttons & button) !== 0
	}

	isPressed(button: number): boolean {
		return (this.pressed & button) !== 0
	}

	isReleased(button: number): boolean {
		return (this.released & button) !== 0
	}

	handleEvent(event: PointerInputEvent) {
		if (this.hasPosition) {
			this._delta.x += event.position.x - this._position.x
			this._delta.y += event.position.y - this._position.y
		}

		this._position = { ...event.position }
		this.hasPosition = true

		this.pressed |= event.buttons & ~this.buttons
		this.released |= this.buttons & ~event.buttons

		this.buttons = event.buttons
	}

	beginFrame() {
		this.pressed = 0
		this.released = 0

		this._delta = { x: 0, y: 0 }
	}

	reset() {
		this.released |= this.buttons
		this.buttons = 0
		this.hasPosition = false
	}
}

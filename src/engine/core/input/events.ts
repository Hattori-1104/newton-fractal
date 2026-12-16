import type { Point } from "#engine/lib/point"

export type KeyboardInputEvent = {
	type: "keydown" | "keyup"
	key: string
	code: string
	repeat: boolean
}

export type PointerInputEvent = {
	type: "pointerdown" | "pointerup" | "pointermove"
	position: Point
	button: number
	buttons: number
}

export type InputEvent =
	| KeyboardInputEvent
	| PointerInputEvent
	| { type: "pointercancel" }
	| { type: "blur" }

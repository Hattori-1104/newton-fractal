import type { Point } from "#engine/lib/point"
import type { UIElement } from "../element"

export type UIPointerEventType =
	| "pointerdown"
	| "pointerup"
	| "pointermove"
	| "pointerenter"
	| "pointerleave"
	| "pointercancel"
	| "click"

export interface UIPointerEvent {
	readonly type: UIPointerEventType
	readonly target: UIElement
	readonly position: Point
	readonly localPosition: Point
	readonly button: number
	readonly buttons: number
}

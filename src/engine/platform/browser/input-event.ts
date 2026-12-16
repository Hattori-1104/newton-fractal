import type { InputManager } from "#engine/core/input/manager"
import type { Point } from "#engine/lib/point"

export class BrowserInput {
	private readonly controller = new AbortController()

	private readonly input: InputManager
	private readonly canvas: HTMLCanvasElement

	constructor(input: InputManager, canvas: HTMLCanvasElement) {
		this.input = input
		this.canvas = canvas

		this.bind()
	}

	private toPosition(event: MouseEvent): Point {
		const rect = this.canvas.getBoundingClientRect()
		return {
			x: event.clientX - rect.left,
			y: event.clientY - rect.top,
		}
	}

	private bind() {
		const signal = this.controller.signal

		this.canvas.tabIndex = 0

		const pointerEvents = ["pointerdown", "pointerup", "pointermove"] as const

		for (const type of pointerEvents) {
			this.canvas.addEventListener(
				type,
				(event) => {
					if (event.pointerType !== "mouse") return

					if (type === "pointermove") {
						this.canvas.focus({ preventScroll: true })
						this.canvas.setPointerCapture(event.pointerId)
					}

					this.input.enqueue({
						type,
						position: this.toPosition(event),
						button: event.button,
						buttons: event.buttons,
					})
				},
				{ signal },
			)
		}

		const keyboardEvents = ["keydown", "keyup"] as const

		for (const type of keyboardEvents) {
			this.canvas.addEventListener(
				type,
				(event) => {
					this.input.enqueue({
						type,
						key: event.key,
						code: event.code,
						repeat: event.repeat,
					})
				},
				{ signal },
			)
		}

		const cancel = () => {
			this.input.enqueue({ type: "pointercancel" })
		}
		this.canvas.addEventListener("pointercancel", cancel, { signal })
		this.canvas.addEventListener("lostpointercapture", cancel, { signal })
		this.canvas.addEventListener(
			"pointerleave",
			(event) => {
				if (!this.canvas.hasPointerCapture(event.pointerId)) {
					cancel()
				}
			},
			{ signal },
		)

		const blur = () => {
			this.input.enqueue({ type: "blur" })
		}

		this.canvas.addEventListener("blur", blur, { signal })
		window.addEventListener("blur", blur, { signal })
	}

	dispose() {
		this.controller.abort()
		this.input.enqueue({ type: "blur" })
	}
}

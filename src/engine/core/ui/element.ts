import type { Point } from "#engine/lib/point"
import type { Rect } from "#engine/lib/rect"
import type { GraphicsContext } from "../graphics"

export abstract class UIElement {
	private _parent: UIElement | null = null
	private readonly _children: UIElement[] = []

	x = 0
	y = 0
	width = 0
	height = 0

	visible = true
	enabled = true

	get parent(): UIElement | null {
		return this._parent
	}

	get children(): readonly UIElement[] {
		return this._children
	}

	get bounds(): Rect {
		return {
			x: this.x,
			y: this.y,
			width: this.width,
			height: this.height,
		}
	}

	get localBounds(): Rect {
		return {
			x: 0,
			y: 0,
			width: this.width,
			height: this.height,
		}
	}

	appendChild(child: UIElement): void {
		for (let node: UIElement | null = this; node !== null; node = node.parent) {
			if (node === child) {
				throw new Error("UIが循環しています")
			}
		}

		child.parent?.removeChild(child)

		this._children.push(child)
		child._parent = this
	}

	removeChild(child: UIElement): void {
		const index = this._children.indexOf(child)
		if (index === -1) return
		this._children.splice(index, 1)
		child._parent = null
	}

	abstract paint(graphics: GraphicsContext): void

	get globalPosition(): Point {
		if (!this.parent) {
			return { x: this.x, y: this.y }
		}

		const parent = this.parent.globalPosition

		return {
			x: parent.x + this.x,
			y: parent.y + this.y,
		}
	}

	get globalBounds(): Rect {
		return {
			...this.globalPosition,
			width: this.width,
			height: this.height,
		}
	}
}

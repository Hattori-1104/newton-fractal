import { GraphicsContext } from "../graphics"
import type { InputEvent } from "../input/events"
import { Layer } from "../layer"
import { Surface } from "../surface"
import type { Viewport } from "../viewport"
import type { UIElement } from "./element"
import { UIRoot } from "./elements/root"
import { UIEventDispatcher } from "./events/dispatcher"
import { paintTree } from "./paint-tree"

export class UISystem {
	readonly root: UIElement
	readonly surface: Surface
	readonly layer: Layer

	private readonly graphics: GraphicsContext
	private readonly dispatcher: UIEventDispatcher

	constructor(viewport: Viewport) {
		this.surface = new Surface(viewport.width, viewport.height)

		this.graphics = new GraphicsContext(this.surface)

		this.root = new UIRoot()
		this.root.width = viewport.width
		this.root.height = viewport.height

		this.layer = new Layer(this.surface, 0, 0, { zIndex: 100 })

		this.dispatcher = new UIEventDispatcher(this.root)
	}

	processEvents(events: readonly InputEvent[]): void {
		for (const event of events) {
			this.dispatcher.dispatch(event)
		}
	}

	render(): void {
		this.surface.pixels.fill(0)

		paintTree(this.root, this.graphics)
	}
}

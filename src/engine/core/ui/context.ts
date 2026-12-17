import { GraphicsContext } from "../graphics"
import { Layer } from "../layer"
import { Surface } from "../surface"
import type { Viewport } from "../viewport"
import type { UIElement } from "./element"
import { UIRoot } from "./elements/root"
import { paintTree } from "./paint-tree"

export class UIContext {
	readonly root: UIElement
	readonly surface: Surface
	readonly layer: Layer

	private readonly graphics: GraphicsContext

	constructor(viewport: Viewport) {
		this.surface = new Surface(viewport.width, viewport.height)

		this.graphics = new GraphicsContext(this.surface)

		this.root = new UIRoot()
		this.root.width = viewport.width
		this.root.height = viewport.height

		this.layer = new Layer(this.surface, 0, 0, { zIndex: 100 })
	}

	render(): void {
		this.surface.pixels.fill(0)

		paintTree(this.root, this.graphics)
	}
}

import { composite, Layer } from "#engine/core/layer"
import type { Presenter } from "#engine/core/presenter"
import { Surface } from "#engine/core/surface"
import type { Viewport } from "#engine/core/viewport"
import type { CanvasPresenter } from "#engine/platform/browser/canvas-presenter"

export class Renderer {
	private readonly presenter: Presenter
	private frameBuffer: Surface

	readonly viewport: Viewport

	constructor(viewport: Viewport, presenter: CanvasPresenter) {
		this.presenter = presenter

		this.viewport = viewport

		this.frameBuffer = new Surface(this.viewport.width, this.viewport.height)
	}

	render(layers: readonly Layer[]): void {
		composite(this.frameBuffer, layers)
		this.presenter.present(this.frameBuffer)
	}
}

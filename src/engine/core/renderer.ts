import { composite, Layer } from "#engine/core/layer";
import { Surface } from "#engine/core/surface";
import type { CanvasPresenter } from "#engine/platform/browser/canvas-presenter";
import type { Presenter } from "#engine/core/presenter";

export class Renderer {
    private readonly presenter: Presenter;
    private frameBuffer: Surface;

    readonly width: number;
    readonly height: number;

    constructor(presenter: CanvasPresenter, width: number, height: number) {
        this.presenter = presenter;

        this.width = width;
        this.height = height;

        this.frameBuffer = new Surface(this.width, this.height);
    }

    render(layers: readonly Layer[]): void {
        composite(this.frameBuffer, layers);
        this.presenter.present(this.frameBuffer);
    }
}

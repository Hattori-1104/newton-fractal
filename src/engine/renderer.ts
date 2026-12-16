import { composite, Layer } from "#engine/layer";
import { Surface } from "#engine/surface";
import "./style.css";
import type { CanvasPresenter } from "./canvas-presenter";

export class Renderer {
    private readonly presenter: CanvasPresenter;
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

import type { Surface } from "#engine/surface";

export class CanvasPresenter {
    private readonly ctx: CanvasRenderingContext2D;
    private readonly canvas: HTMLCanvasElement;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("キャンバスコンテキストがありません");

        this.ctx = ctx;
    }

    present(surface: Surface): void {
        if (this.canvas.width !== surface.width) {
            this.canvas.width = surface.width;
        }

        if (this.canvas.height !== surface.height) {
            this.canvas.height = surface.height;
        }

        const imageData = new ImageData(surface.pixels, surface.width, surface.height);

        this.ctx.putImageData(imageData, 0, 0);
    }
}

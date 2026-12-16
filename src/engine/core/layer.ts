import { blend, type Surface } from "#engine/core/surface";

export class Layer {
    readonly surface: Surface;
    readonly x: number;
    readonly y: number;
    readonly zIndex: number;
    readonly opacity: number;
    readonly visible: boolean;

    constructor(
        surface: Surface,
        x: number,
        y: number,
        options: { zIndex?: number; opacity?: number; visible?: boolean } = {},
    ) {
        this.surface = surface;
        this.x = x;
        this.y = y;

        this.zIndex = options.zIndex ?? 0;
        this.opacity = options.opacity ?? 1;
        this.visible = options.visible ?? true;
    }
}

export function composite(target: Surface, layers: readonly Layer[]): void {
    target.clear();

    const sortedLayers = layers.filter((l) => l.visible).sort((a, b) => a.zIndex - b.zIndex);

    for (const layer of sortedLayers) {
        blend(target, layer.surface, layer.x, layer.y, layer.opacity);
    }
}

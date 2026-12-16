import { clamp } from "#engine/lib/clamp";

export type Color = [r: number, g: number, b: number, a: number];

/**
 * factor = 1 で a
 * factor = 0 で b
 */
export function blendColor(a: Color, b: Color, factor: number): Color {
    const normalized = clamp(factor, 0, 1);
    return [
        a[0] * normalized + b[0] * (1 - normalized),
        a[1] * normalized + b[1] * (1 - normalized),
        a[2] * normalized + b[2] * (1 - normalized),
        a[3] * normalized + b[3] * (1 - normalized),
    ];
}

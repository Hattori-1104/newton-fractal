import { blendColor, type Color } from "#engine/color";
import { intersectRect } from "#engine/rect";

export class Surface {
    public readonly pixels: Uint8ClampedArray<ArrayBuffer>;
    public readonly width: number;
    public readonly height: number;

    constructor(width: number, height: number) {
        this.pixels = new Uint8ClampedArray(width * height * 4);
        this.width = width;
        this.height = height;
    }
    clear() {
        this.pixels.fill(0);
    }

    putPixel(x: number, y: number, color: Color): void {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) throw new Error("Out of range");

        const offset = (y * this.width + x) * 4;

        this.pixels.set(color, offset);
    }

    getPixel(x: number, y: number): Color {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) throw new Error("Out of range");
        const start = (y * this.width + x) * 4;
        return Array.from(this.pixels.slice(start, start + 4)) as Color;
    }
}

export function blend(target: Surface, source: Surface, x: number, y: number, opacity = 1.0): void {
    const intersection = intersectRect(
        { x: 0, y: 0, width: target.width, height: target.height },
        { x, y, width: source.width, height: source.height },
    );
    if (!intersection) return;

    for (let dy = 0; dy < intersection.height; dy++) {
        for (let dx = 0; dx < intersection.width; dx++) {
            const sColor = source.getPixel(dx, dy);
            if (opacity === 1 && sColor[3] === 255) {
                target.putPixel(x + dx, y + dy, source.getPixel(dx, dy));
            } else {
                target.putPixel(
                    x + dx,
                    y + dy,
                    blendColor(target.getPixel(x + dx, y + dy), source.getPixel(dx, dy), opacity),
                );
            }
        }
    }
}

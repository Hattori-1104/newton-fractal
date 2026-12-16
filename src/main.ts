import { approximate, getNearest } from "./core/compute";
import { setupCanvas } from "./core/dom";
import { render, type Layer } from "./core/render";
import { Complex } from "./lib/complex";
import "./style.css";

const IMAGE_SIZE = 400;

const approx = approximate(
    (z) => z.mul(z).mul(z).sub(new Complex(1)),
    (z) => z.mul(z).mul(new Complex(2)),
)(4);
const nearest = getNearest([
    new Complex(1),
    new Complex(-1 / 2, Math.sqrt(3) / 2),
    new Complex(-1 / 2, -Math.sqrt(3) / 2),
]);

const { ctx } = setupCanvas(IMAGE_SIZE);

const VIEW_SIZE = 4;

const newtonLayer: Layer = (w, h, bitmap) => {
    const viewToCoord = (vx: number, vy: number): [number, number] => [
        (vx / w - 0.5) * VIEW_SIZE,
        (vy / h - 0.5) * VIEW_SIZE,
    ];

    for (let vy = 0; vy < h; vy++) {
        for (let vx = 0; vx < w; vx++) {
            const offset = (vy * w + vx) * 4;
            const [x, y] = viewToCoord(vx, vy);

            const index = nearest(approx(new Complex(x, y)));
            bitmap[offset + index] = 255;
            bitmap[offset + 3] = 255;
        }
    }

    return bitmap;
};

render(ctx, IMAGE_SIZE, IMAGE_SIZE)([newtonLayer])();

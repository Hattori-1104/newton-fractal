import { CanvasPresenter } from "#engine/canvas-presenter";
import { Layer } from "#engine/layer";
import { Renderer } from "#engine/renderer";
import { Surface } from "#engine/surface";
import { Complex } from "./complex";
import { approximate, getNearest } from "./compute";

const presenter = new CanvasPresenter(document.getElementById("canvas") as HTMLCanvasElement);

const VIEW_SIZE = 4;
const RENDER_SIZE = 200;

const renderer = new Renderer(presenter, RENDER_SIZE, RENDER_SIZE);

const fractalSurface = new Surface(RENDER_SIZE, RENDER_SIZE);

const viewToCoord = (vx: number, vy: number): [number, number] => [
    (vx / RENDER_SIZE - 0.5) * VIEW_SIZE,
    (vy / RENDER_SIZE - 0.5) * VIEW_SIZE,
];

const approx = approximate(
    (z) => z.mul(z).mul(z).sub(new Complex(1)),
    (z) => z.mul(z).mul(new Complex(2)),
)(4);
const nearest = getNearest([
    new Complex(1),
    new Complex(-1 / 2, Math.sqrt(3) / 2),
    new Complex(-1 / 2, -Math.sqrt(3) / 2),
]);

for (let vy = 0; vy < RENDER_SIZE; vy++) {
    for (let vx = 0; vx < RENDER_SIZE; vx++) {
        const offset = (vy * RENDER_SIZE + vx) * 4;
        const [x, y] = viewToCoord(vx, vy);
        const index = nearest(approx(new Complex(x, y)));
        fractalSurface.pixels[offset + index] = 255;
        fractalSurface.pixels[offset + 3] = 255;
    }
}

const fractalLayer = new Layer(fractalSurface, 0, 0);

renderer.render([fractalLayer]);

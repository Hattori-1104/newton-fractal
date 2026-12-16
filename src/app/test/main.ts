import { CanvasPresenter } from "#engine/platform/browser/canvas-presenter";
import { Layer } from "#engine/core/layer";
import { Renderer } from "#engine/core/renderer";
import { Surface } from "#engine/core/surface";

const presenter = new CanvasPresenter(document.getElementById("canvas") as HTMLCanvasElement);
const renderer = new Renderer(presenter, 40, 40);

const testSurface = new Surface(10, 10);
testSurface.putPixel(1, 1, [255, 0, 0, 255]);

const testLayer = new Layer(testSurface, 0, 0);
const testLayer2 = new Layer(testSurface, 2, 0);

renderer.render([testLayer2, testLayer]);

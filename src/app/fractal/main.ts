import { Renderer } from "#engine/core/renderer";
import { CanvasPresenter } from "#engine/platform/browser/canvas-presenter";
import { createFractalLayer } from "./layers/fractal";
import * as models from "./models";

const presenter = new CanvasPresenter(document.getElementById("canvas") as HTMLCanvasElement);

export const canvasWidth = 400;
export const canvasHeight = 300;

const renderer = new Renderer(presenter, canvasWidth, canvasHeight);

const fractalLayer = createFractalLayer(models.Z3, 3);

renderer.render([fractalLayer]);

import { assertCanvasElement, assertNonNull } from "../lib/assert";

export const setupCanvas = (size: number) => {
    const canvas = document.getElementById("canvas");
    assertNonNull(canvas);
    assertCanvasElement(canvas);

    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");
    assertNonNull(ctx);

    ctx.imageSmoothingEnabled = false;

    return { ctx, canvas };
};

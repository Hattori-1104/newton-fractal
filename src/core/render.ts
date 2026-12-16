export type Layer = (width: number, height: number, bitmap: Uint8ClampedArray) => Uint8ClampedArray;

export const render = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const imageData = new ImageData(width, height);
    let bitmap: Uint8ClampedArray = imageData.data;
    return (layers: readonly Layer[]) => {
        for (const layer of layers) {
            bitmap = layer(width, height, bitmap);
        }

        return () => {
            ctx.putImageData(imageData, 0, 0);
        };
    };
};

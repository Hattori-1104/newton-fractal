import { Complex } from "./complex";
import type { ComputePreset } from "./compute";

export const Z3: ComputePreset = {
    f: (z) => z.mul(z).mul(z).sub(new Complex(1)),
    df: (z) => z.mul(z).mul(new Complex(2)),
    solutions: [
        new Complex(1),
        new Complex(-1 / 2, Math.sqrt(3) / 2),
        new Complex(-1 / 2, -Math.sqrt(3) / 2),
    ],
};

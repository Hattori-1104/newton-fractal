import type { Complex } from "../lib/complex";

export type ComputePreset = {
    f: Complex;
    df: Complex;
    solutions: readonly Complex[];
};

export type ComplexFunction = (z: Complex) => Complex;

export const approximate = (f: ComplexFunction, df: ComplexFunction) => {
    const recurrence = (z: Complex) => z.sub(f(z).div(df(z)));

    return (order: number) => (z_0: Complex) => {
        let z_n = z_0;
        for (let n = 0; n < order; n++) {
            z_n = recurrence(z_n);
        }
        return z_n;
    };
};

export const getNearest = (points: readonly Complex[]) => (z: Complex) => {
    let minDistance = Infinity;
    let minPointIndex = 0;
    for (const [i, p] of points.entries()) {
        const d = p.sub(z).abs();
        if (d < minDistance) {
            minDistance = d;
            minPointIndex = i;
        }
    }
    return minPointIndex;
};

export function assertNonNull<T>(value: T): asserts value is Exclude<T, null | undefined> {
    if (value != null) return;
    throw new Error("値が null または undefined です");
}

export function assertCanvasElement(element: HTMLElement): asserts element is HTMLCanvasElement {
    if (element instanceof HTMLCanvasElement) return;
    throw new Error("canvas要素ではありません");
}

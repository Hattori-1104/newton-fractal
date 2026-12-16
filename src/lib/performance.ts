const registry: Record<string, [number, number | null]> = {};

export function start(name = "main") {
    registry[name] = [performance.now(), null];
    console.log(`[${name}] measurement start`);
}

export function stop(name = "main") {
    const record = registry[name];
    if (!record) return;

    record[1] = performance.now();

    const took = record[1] - record[0];

    console.log(`[${name}] ${took} ms`);
}

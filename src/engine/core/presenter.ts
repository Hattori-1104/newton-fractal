import type { Surface } from "#engine/core/surface";

export interface Presenter {
    present(surface: Surface): void;
}

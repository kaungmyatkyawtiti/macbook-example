import { BoundStore } from "@/lib/hooks/useBoundStore";
import { StateCreator } from "zustand";

interface State {
  color: string;
  scale: number;
  texture: string;
}

interface Actions {
  setColor: (color: string) => void;
  setScale: (scale: number) => void;
  setTexture: (texture: string) => void;
}

export type ProductViewerSlice = State & Actions;

const initState: State = {
  color: "#2e2c2e",
  scale: 0.08,
  texture: "/videos/feature-1.mp4",
}

export const createProductViewerSlice: StateCreator<
  BoundStore,
  [["zustand/devtools", never], ["zustand/immer", never]],
  [],
  ProductViewerSlice
> = (set) => ({
  ...initState,
  setColor: (color: string) =>
    set((state) => { state.color = color },
      undefined,
      "productViewer/setColor"
    ),

  setScale: (scale: number) =>
    set((state) => { state.scale = scale },
      undefined,
      "productViewer/setScale"
    ),

  setTexture: (texture: string) =>
    set((state) => { state.texture = texture },
      undefined,
      "productViewer/setTexture"
    ),
});

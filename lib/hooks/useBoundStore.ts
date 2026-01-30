import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { devtools } from "zustand/middleware";
import { createProductViewerSlice, ProductViewerSlice } from "../features/product-viewer/ProductViewerSlice";

export type BoundStore =
  ProductViewerSlice

export const useBoundStore = create<BoundStore>()(
  devtools(
    immer((...args) => ({
      ...createProductViewerSlice(...args),
    }))
  )
);

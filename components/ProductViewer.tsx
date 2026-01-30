"use client"

import { useBoundStore } from "@/lib/hooks/useBoundStore";
import { cn } from "@/lib/utils";

const ProductViewer = () => {
  const { setColor, setScale } = useBoundStore();
  const color = useBoundStore(state => state.color);
  const scale = useBoundStore(state => state.scale);

  console.log("color & scale", color, scale);
  return (
    <section
      id="product-viewer"
      className="container relative min-h-dvh mx-auto px-5 2xl:px-0 mt-10"
    >
      <h2
        className="text-white font-semibold text-3xl lg:text-6xl"
      >
        Take a closer look.
      </h2>

      <div
        className="absolute z-50 bottom-40 lg:bottom-40 2xl:bottom-52 left-1/2 -translate-x-1/2"
      >
        <p>
          {`Macbook Pro | Available in 14" & 16" in Space Gray & Dark colors`}
        </p>

        <div className="flex-center gap-5 mt-5">
          <div className="color-control">
            <div
              className={cn(
                "bg-neutral-200",
                color === "#adb5bd" && "active"
              )}
              onClick={() => setColor("#adb5bd")}
            />
            <div
              className={cn(
                "bg-neutral-900",
                color === "#2e2c2e" && "active"
              )}
              onClick={() => setColor("#2e2c2e")}
            />
          </div>

          <div className="size-control">
            <div
              onClick={() => setScale(0.06)}
              className={cn(
                scale === 0.06 ? 'bg-white text-black' : 'bg-transparent text-white'
              )}
            >
              <p>{`14"`}</p>
            </div>
            <div
              onClick={() => setScale(0.08)}
              className={cn(
                scale === 0.08 ? 'bg-white text-black' : 'bg-transparent text-white'
              )}
            >
              <p>{`16"`}</p>
            </div>
          </div>
        </div>
      </div>
      {/* <Canvas id="canvas" camera={{ position: [0, 2, 5], fov: 50, near: 0.1, far: 100 }}> */}
      {/*   <StudioLights /> */}
      {/**/}
      {/*   <ModelSwitcher scale={isMobile ? scale - 0.03 : scale} isMobile={isMobile} /> */}
      {/* </Canvas> */}
    </section>
  )
}
export default ProductViewer

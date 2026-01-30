"use client";

import Image from "next/image"
import { useEffect, useRef } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 2;
  }, [])

  return (
    <section
      id="hero"
      className="min-h-dvh col-center overflow-hidden text-center"
    >
      <div className="relative z-10 col-enter lg:translate-y-16 space-y-3">
        <h1 className="font-semibold text-2xl lg:text-3xl 2xl:text-5xl">
          MacBook Pro
        </h1>
        <Image
          src="/title.png"
          alt="MacBook Title"
          width={600}
          height={600}
          loading="eager"
        />
      </div>

      <video
        ref={videoRef}
        src="/videos/hero.mp4"
        autoPlay
        muted
        playsInline
        className="lg:translate-y-5 2xl:translate-y-0"
      />

      <button
        className="primary-btn relative mb-5 mt-10 lg:mt-0"
      >
        Buy
      </button>

      <p className="lg:h3-semibold base-semibold">
        From $1599 or $133/mo for 12 months
      </p>
    </section>
  )
}

export default Hero

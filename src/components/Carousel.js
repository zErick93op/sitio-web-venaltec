'use client'

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'

export default function EmblaCarousel() {
  const [emblaRef] = useEmblaCarousel()

  return (
    <div className="embla">
      <div className="embla__viewport h-screen" ref={emblaRef}>
        <div className="embla__container h-full ">
          <div className="embla__slide relative h-full w-full overflow-hidden">
            <div className="absolute inset-0 bg-[url(/carrusel-inicio/imagen1.webp)] bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
          </div>

          <div className="embla__slide relative h-full w-full overflow-hidden">
            <div className="absolute inset-0 bg-[url(/carrusel-inicio/imagen2.webp)] bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
          </div>

          <div className="embla__slide relative h-full w-full overflow-hidden">
            <div className="absolute inset-0 bg-[url(/carrusel-inicio/imagen3.webp)] bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
          </div>

          <div className="embla__slide relative h-full w-full overflow-hidden">
            <div className="absolute inset-0 bg-[url(/carrusel-inicio/imagen4.webp)] bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  )
}

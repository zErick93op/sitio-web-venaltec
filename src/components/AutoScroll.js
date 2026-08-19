'use client'

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

export default function LogosCarousel() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 1200, stopOnInteraction: false, duration: 0.8 })]
  )

  return (
    <div className="embla">
      <div className="embla__viewport h-[90px]" ref={emblaRef}>
        <div className="embla__container h-full">

          <div className="embla__slide flex items-center justify-center">
            <img src="/logos/Entel_logo_pe 2.svg" alt="Entel" className="h-[60px] w-auto" />
          </div>

          <div className="embla__slide flex items-center justify-center">
            <img src="/logos/mtc-ministerio-de-transportes-y-comunicaciones-seeklogo 2.svg" alt="MTC" className="h-[60px] w-auto" />
          </div>

          <div className="embla__slide flex items-center justify-center">
            <img src="/logos/ministerio-de-energia-y-minas-peru-seeklogo 2.svg" alt="Ministerio de Energía" className="h-[60px] w-auto" />
          </div>

        </div>
      </div>
    </div>
  )
}

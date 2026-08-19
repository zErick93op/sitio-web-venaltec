'use client'

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'

const logos = [
  { src: '/logos/Entel_logo_pe 2.svg', alt: 'Entel' },
  { src: '/logos/mtc-ministerio-de-transportes-y-comunicaciones-seeklogo 2.svg', alt: 'MTC' },
  { src: '/logos/ministerio-de-energia-y-minas-peru-seeklogo 2.svg', alt: 'Ministerio de Energía' },
  { src: '/logos/starlink-seeklogo 2.svg', alt: 'Starlink' },
]

export default function LogosCarousel() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [AutoScroll({ speed: 1.5, startDelay: 0, stopOnInteraction: false, stopOnMouseEnter: true })]
  )

  return (
    <div className="embla logos-embla overflow-x-clip">
      <div className="embla__viewport h-[90px] overflow-x-clip" ref={emblaRef}>
        <div className="embla__container logos-container h-full">
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <React.Fragment key={i}>
              <div className="embla__slide logos-slide">
                <img src={logo.src} alt={logo.alt} className="h-[60px] w-auto" />
              </div>
              {(i + 1) % 3 === 0 && (
                <div className="logos-spacer" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}

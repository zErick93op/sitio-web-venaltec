'use client'

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'

export default function EmblaCarousel() {
  const [emblaRef] = useEmblaCarousel({loop: false}, [Autoplay ({delay: 3000, stopOnInteraction: false,})])

  return (
    <div className="embla">
      <div className="embla__viewport h-screen" ref={emblaRef}>
        <div className="embla__container h-full ">
          <div className="embla__slide relative h-full w-full overflow-hidden z-0">
            <Image src="/carrusel-inicio/imagenCarrusel1.webp" alt="Imagen Carrusel Numero 1" fill priority sizes="100vw" className="object-cover absolute z-10" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-20" />
            <div className="absolute h-full w-full z-30 flex justify-start items-center p-[30px]">
              <div className='flex flex-col gap-[20px]'>
                <div>
                  <span className='text-white font-bold text-[1.5rem] md:text-[4rem] block' >Conectamos, Energizamos,</span>
                  <span className='text-white font-bold text-[1.5rem] md:text-[4rem] block'>Protegemos y Aseguramos</span>
                  <span className='text-white font-bold text-[1.5rem] md:text-[4rem]'>tu Emprendimiento Rural</span>
                </div>

                <a href='#' className='text-white font-light text-center p-[20px] bg-[#A73918] w-[100%] md:w-[30%] rounded-md '>Impulsa tu negocio ya!</a>

              </div>
            </div>
          </div>

          <div className="embla__slide relative h-full w-full overflow-hidden">
            <Image src="/carrusel-inicio/ImagenCarrusel2.webp" alt="Imagen Carrusel Numero 2" fill loading="lazy" sizes="100vw" className="object-cover absolute"/>
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
            <div className="absolute h-full w-full z-30 flex justify-start items-center p-[30px]">
              <div className='flex flex-col gap-[20px]'>
                <div>
                  <span className='text-white font-bold text-[1.5rem] md:text-[3rem] block' >Soluciones integradas de Starlink + Energía Solar +</span>
                  <span className='text-white font-bold text-[1.5rem] md:text-[3rem] block'>Ciberseguridad + Cumplimiento Normativo para zonas </span>
                  <span className='text-white font-bold text-[1.5rem] md:text-[3rem]'>tu rurales y de sierra.</span>
                </div>

                <a href='#' className='text-white font-light text-center p-[20px] bg-white/10 border border-white/20 w-[100%] md:w-[30%] rounded-md backdrop-blur-sm'>¡Cotiza hoy y conéctate!</a>

              </div>
            </div>
          </div>

          <div className="embla__slide relative h-full w-full overflow-hidden">
            <Image src="/carrusel-inicio/ImagenCarrusel3.webp" alt="Imagen Carrusel Numero 3" fill loading="lazy" sizes="100vw" className="object-cover absolute"/>
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
            <div className="absolute h-full w-full z-30 flex justify-start items-center p-[30px]">
              <div className='flex flex-col gap-[20px]'>
                <div>
                  <span className='text-white font-bold text-[1.5rem] md:text-[3rem] block' >Un solo proveedor con presencia local que cierra la brecha digital</span>
                  <span className='text-white font-bold text-[1.5rem] md:text-[3rem] block'>y energética de tu negocio.</span>
                </div>

                <a href='#' className='text-white font-light text-center p-[20px] bg-[#A73918] w-[100%] md:w-[30%] rounded-md '>¡Quiero mi solución completa!</a>

              </div>
            </div>
          </div>

          <div className="embla__slide relative h-full w-full overflow-hidden">
            <Image src="/carrusel-inicio/ImagenCarrousel4.webp" alt="Imagen Carrusel Numero 4" fill loading="lazy" sizes="100vw" className="object-cover absolute"/>
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
            <div className="absolute h-full w-full z-30 flex justify-start items-center p-[30px]">
              <div className='flex flex-col gap-[20px]'>
                <div>
                  <span className='text-white font-bold text-[1.5rem] md:text-[3rem] block' >Un solo proveedor local que cierra la brecha digital y energética</span>
                  <span className='text-white font-bold text-[1.5rem] md:text-[3rem] block'>de tu emprendimiento.</span>
                </div>

                <a href='#' className='text-white font-light text-center p-[20px] bg-white/20 border w-[100%] md:w-[30%] rounded-md border-white/20 backdrop-blur-sm '>¡Cotiza hoy y conéctate!</a>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

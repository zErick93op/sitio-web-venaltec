'use client'

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'
import Iconoestrella from "../../public/iconos/Iconoestrella"
import clientes from "../data/clientes"

export default function ClientesCarousel() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [AutoScroll({ speed: 1.5, startDelay: 0, stopOnInteraction: false, stopOnMouseEnter: true })]
  )

  return (
    <div className="embla clientes-embla overflow-x-clip">
      <div className="embla__viewport overflow-x-clip" ref={emblaRef}>
        <div className="embla__container clientes-container h-full">
          {[...clientes, ...clientes, ...clientes].map((cliente, i) => (
            <div key={i} className="embla__slide clientes-slide flex items-center justify-center">
              <article className='bg-white border border-[#E2E8F0] rounded-2xl p-[40px] flex justify-center flex-col gap-[13px] box-sombra max-w-[582px] h-[250px]'>
                <div className='flex gap-[5px]'>
                    <Iconoestrella/> <Iconoestrella/> <Iconoestrella/> <Iconoestrella/>
                </div>
                <div className=''>
                  <p className='text-[#1A1C1C]'>"{cliente.texto}"</p>
                </div>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-[10px]'>
                    <img src={cliente.imagen} alt={cliente.nombre} className='w-[40px] h-[40px] object-contain' />
                    <div>
                      <p className='font-bold text-[#1A1C1C]'>{cliente.nombre}</p>
                      <p className='text-[#444650]'>{cliente.cargo}</p>
                    </div>
                  </div>
                  <div>
                    <p className='font-bold text-[#1A1C1C]'>{cliente.ubicacion}</p>
                    <p className='text-[#444650]'>{cliente.nombreubi}</p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

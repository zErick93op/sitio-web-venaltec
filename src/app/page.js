'use client'

import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import EmblaCarousel from "../components/Carousel"
import DotField from '../components/DotField'
import Cardservicio from "../components/Cardservicio"
import servicios from "../data/servicios"


export default function Page() {
  return (
    <>
      <Navbar/>
      <EmblaCarousel/>
      <section className="relative min-h-screen">
      <div className="absolute inset-0 z-0">
        <DotField dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          cursorRadius={500}
          cursorForce={0.1}
          bulgeOnly
          gradientFrom="#111827"
          gradientTo="#4b5563"
          glowColor="transparent" />
      </div>
      <div className="md:p-[50px]">
        <div className="relative z-20 w-[100%] flex justify-center py-[10px]">
          <div className="border-b-4 border-[#A73918] w-auto text-center">
            <h2 className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[3rem]">Nuestros Pilares</h2>
          </div>
          </div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20 place-items-center min-h-screen px-6 py-16">
          {servicios.map((servicio) => (
            <Cardservicio key={servicio.titulo} {...servicio} />
          ))}
        </div>
      </div>
      </section>
      <Footer/>
    </>
  )
}
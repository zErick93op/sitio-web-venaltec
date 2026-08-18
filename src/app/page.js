'use client'

import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import EmblaCarousel from "../components/Carousel"
import DotField from '../components/DotField'
import Cardservicio from "../components/Cardservicio"
import servicios from "../data/servicios"
import Bgcirclemove from "../components/Bgcirclemove"
import IconoCheck from "../../public/iconos/Iconocheck"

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
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 place-items-center min-h-screen px-6 py-16">
            {servicios.map((servicio) => (
              <Cardservicio key={servicio.titulo} {...servicio} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative min-h-screen">
            <div className="absolute inset-0">
              <Bgcirclemove/>
            </div>
            <div className="relative z-20 w-[100%] flex flex-col justify-center py-[10px]">
              <div className="relative flex flex-col items-center">
                <div className="border-b-4 border-[#A73918] w-auto text-center">
                  <h2 className="text-white font-bold text-[1.5rem] md:text-[3rem]">Paquetes Venaltec Total</h2>
                </div>
                <span className="text-white font-normal text-[1rem] md:text-[1.5rem]">Todo en uno para tu MiPyme</span>
              </div>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 min-h-screen p-[50px] gap-[70px] place-items-center">

                <article className="bg-white w-[100%] sm:w-[412px] rounded-2xl border-2 border-[#1E4F91] flex flex-col gap-[20px]">
                    <div className="p-[32px] border-b-2 border-[#F1F5F9]" >
                      <h3 className="text-[#1A1C1C] text-[1.5rem] font-bold">Venaltec Rural Avanzado</h3>
                    </div>
                    <div className="p-[30px]">
                      <ul className="flex flex-col gap-[15px]">
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 1</li>
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 2</li>
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 3</li>
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 4</li>
                      </ul>
                    </div>
                    <div className=" w-[100%]  text-center flex flex-col p-[30px]">
                      <a className=" py-[12px] w-[100%] border-[#00103E] border-1 rounded-sm" href="#">Quiero este paquete</a>
                    </div>
                </article>

                <article className="bg-white w-[100%] sm:w-[412px] sm:h-[520px]  rounded-2xl border-2 border-[#A73918] flex flex-col gap-[20px] relative">
                    <div className="absolute top-0 right-0 bg-[#A73918] px-[15px] py-[4px] rounded-sm rounded-r-lg">
                      <span className="text-[12px] text-white font-bold">MÁS POPULAR</span>
                    </div>
                    <div className="p-[32px] bg-[#A73918]/10 border-b-2 border-[#F1F5F9] rounded-sm">
                      <h3 className="text-[#1A1C1C] text-[1.5rem] font-bold">Venaltec Rural Avanzado</h3>
                    </div>
                    <div className="p-[30px]">
                      <ul className="flex flex-col gap-[15px]">
                        <li><IconoCheck className="text-[#A73918] inline mr-[10px]"/>Beneficio 1</li>
                        <li><IconoCheck className="text-[#A73918] inline mr-[10px]"/>Beneficio 2</li>
                        <li><IconoCheck className="text-[#A73918] inline mr-[10px]"/>Beneficio 3</li>
                        <li><IconoCheck className="text-[#A73918] inline mr-[10px]"/>Beneficio 4</li>
                      </ul>
                    </div>
                    <div className=" w-[100%] h-[100px] text-center flex flex-col p-[30px]">
                      <a className=" py-[12px] w-[100%] rounded-sm bg-[#A73918] text-white " href="#">Quiero este paquete</a>
                    </div>
                </article>

                <article className="bg-white w-[100%] sm:w-[412px] rounded-2xl border-2 border-[#1E4F91] flex flex-col gap-[20px]">
                    <div className="p-[32px] border-b-2 border-[#F1F5F9]">
                      <h3 className="text-[#1A1C1C] text-[1.5rem] font-bold">Venaltec Rural Avanzado</h3>
                    </div>
                    <div className="p-[30px]">
                      <ul className="flex flex-col gap-[15px]">
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 1</li>
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 2</li>
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 3</li>
                        <li><IconoCheck className="text-[#16A34A] inline mr-[10px]"/>Beneficio 4</li>
                      </ul>
                    </div>
                    <div className=" w-[100%] text-center flex flex-col p-[30px]">
                      <a className=" py-[12px] w-[100%] border-[#00103E] border-1 rounded-sm" href="#">Quiero este paquete</a>
                    </div>
                </article>

              </div>
            </div>
      </section>

      <Footer/>
    </>
  )
}
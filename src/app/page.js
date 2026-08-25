'use client'

import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import EmblaCarousel from "../components/Carousel"
import DotField from '../components/DotField'
import Cardservicio from "../components/Cardservicio"
import servicios from "../data/servicios"
import Bgcirclemove from "../components/Bgcirclemove"
import LogosCarousel from "../components/AutoScroll"
import IconoCheck from "../../public/iconos/Iconocheck"
import Iconoclientes from "../../public/iconos/Iconoclientes"
import Iconolocation from "../../public/iconos/Iconolocation"
import Iconoherramienta from "../../public/iconos/Iconoherramienta"
import ClientesCarousel from "../components/AutoScrollClientes"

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
              <div className="flex justify-center py-[10px]">
                <div className="border-b-4 border-[#A73918] w-auto text-center">
                  <h2 className="text-white font-bold text-[1.5rem] md:text-[3rem]">Paquetes Venaltec Total</h2>
                </div>
              </div>
              <span className="text-white font-normal text-[1rem] md:text-[1.5rem] text-center">Todo en uno para tu MiPyme</span>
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
              <h2 className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[3rem]">Sectores que Atendemos</h2>
            </div>
          </div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 place-items-center min-h-screen px-6 py-16">

            <article className="w-[100%] h-[288px] flex  justify-center items-center bg-[url(/sectores/Agroindrustria.webp)] bg-cover bg-center rounded-lg p-[20px]">

                <a href='#' className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px] bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Agroindrustria Rural</a>

            </article>

            <article className="w-[100%] h-[288px] flex justify-center items-center bg-[url(/sectores/Turismoruralyhb.webp)] bg-cover bg-center rounded-lg p-[20px]">

              <a href="" className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px] bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Turismo Rural y Hoteles Boutique</a>

            </article>
            
            <article className="w-[100%] h-[288px] flex justify-center items-center bg-[url(/sectores/Clinicasycentroseducativos.webp)] bg-cover bg-center rounded-lg p-[20px]">
            
              <a href="" className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px] bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Clínicas y Centros Educativos Privados</a>

            </article>

            <article className="w-[100%] h-[288px] flex justify-center items-center bg-[url(/sectores/Sectorpublico.webp)] bg-cover bg-center rounded-lg p-[20px]">
            
              <a href="" className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px]bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Sector Público</a>

            </article>  
          </div>
        </div>
      </section>

      <section className="relative md:p-[50px]">
            <div className="absolute inset-0">
              <Bgcirclemove/>
            </div>
            <div className="relative z-20 w-[100%] flex flex-col items-center gap-[50px]">
              <div className="flex justify-center py-[10px]">
                <div className="border-b-4 border-[#A73918] w-auto text-center">
                  <h2 className="text-white font-bold text-[1.5rem] md:text-[3rem]">Confianza Que Respaldamos</h2>
                </div>
              </div>
              <div className="w-[100%] flex justify-around flex-wrap sm:flex-nowrap px-[20px]">

                  <div className="flex flex-row gap-[10px] items-center">
                    <Iconoherramienta/>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-white font-bold text-[2rem] text">+200</span>
                      <span className="text-white font-light text-[1.5rem] text-center">instalaciones Confianza que Respaldamos</span>
                    </div>
                  </div>

                  <div className="flex flex-row gap-[10px] items-center w-[800px] sm:justify-center">
                    <Iconoclientes/>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-white font-light text-[1.5rem] "> <span className="text-white font-bold text-[2rem]">500</span> Clientes atentidos</span>
                      <span className="text-white font-light text-[1.5rem]"> <span className="text-white font-bold text-[2rem]">+20</span> años de experiencia</span>
                    </div>
                  </div>

                  <div className="flex flex-row gap-[10px] items-center">
                    <Iconolocation/>
                    <div className="flex items-center">
                      <span className="text-white font-light text-[1.5rem]">Soporte local en <span className="text-white font-bold text-[2rem]">8 regiones del Perú</span> </span>
                    </div>
                  </div>

              </div>
              <div className="w-full overflow-x-clip">
                <LogosCarousel />
              </div>
            </div>
      </section>
      <section className="relative md:p-[50px]">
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
        <div className="h-[600px]">
          <div className="flex justify-center py-[10px]">
            <div className="border-b-4 border-[#A73918] w-auto text-center">
              <h2 className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[3rem]">Lo que dicen nuestros clientes</h2>
            </div>
          </div>
          <div className="overflow-x-clip w-full h-[450px] flex flex-col justify-center">
            <ClientesCarousel/>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  )
}

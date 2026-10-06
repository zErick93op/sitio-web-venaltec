'use client'

import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import EmblaCarousel from "../../components/Carousel"
import DotField from '../../components/DotField'
import Cardservicio from "../../components/Cardservicio"
import servicios from "../../data/servicios"
import Bgcirclemove from "../../components/Bgcirclemove"
import LogosCarousel from "../../components/AutoScroll"
import IconoCheck from "../../../public/iconos/Iconocheck"
import Iconoclientes from "../../../public/iconos/Iconoclientes"
import Iconolocation from "../../../public/iconos/Iconolocation"
import Iconoherramienta from "../../../public/iconos/Iconoherramienta"
import ClientesCarousel from "../../components/AutoScrollClientes"
import Bgcta from "../../components/Bgcta"
import { motion } from "framer-motion"


export default function Page() {
  return (
    <>
      <Navbar/>
      <EmblaCarousel/>
      <section className="relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <DotField dotRadius={1.5}
            dotSpacing={24}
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
            <div className=" w-auto text-center">
              <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[3rem] border-b-4 border-[#A73918]">Nuestros Pilares</motion.h2>
            </div>
          </div>
          <div className="relative z-10 flex flex-wrap justify-center gap-20 min-h-screen px-6 py-16">
            {servicios.slice(0, 4).map((servicio) => (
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
                <div className=" w-auto text-center">
                  <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-bold text-[1.5rem] md:text-[3rem] border-b-4 border-[#A73918]">Paquetes Venaltec Total</motion.h2>
                </div>
              </div>
              <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-normal text-[1rem] md:text-[1.5rem] text-center">Todo en uno para tu MiPyme</motion.span>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 min-h-screen p-[50px] gap-[70px] place-items-center">

                <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white w-[100%] sm:w-[412px] rounded-2xl border-2 border-[#1E4F91] flex flex-col gap-[20px]">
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
                </motion.article>

                <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white w-[100%] sm:w-[412px] sm:h-[520px]  rounded-2xl border-2 border-[#A73918] flex flex-col gap-[20px] relative">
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
                </motion.article>

                <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white w-[100%] sm:w-[412px] rounded-2xl border-2 border-[#1E4F91] flex flex-col gap-[20px]">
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
                </motion.article>

              </div>
            </div>
      </section>

      <section className="relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <DotField dotRadius={1.5}
            dotSpacing={24}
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
            <div className="w-auto text-center">
              <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[3rem] border-b-4 border-[#A73918]">Sectores que Atendemos</motion.h2>
            </div>
          </div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 place-items-center min-h-screen px-6 py-16">

            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[100%] h-[288px] flex  justify-center items-center bg-[url(/sectores/Agroindrustria.webp)] bg-cover bg-center rounded-lg p-[20px]">

                <a href='#' className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px] bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Agroindrustria Rural</a>

            </motion.article>

            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[100%] h-[288px] flex justify-center items-center bg-[url(/sectores/Turismoruralyhb.webp)] bg-cover bg-center rounded-lg p-[20px]">

              <a href="" className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px] bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Turismo Rural y Hoteles Boutique</a>

            </motion.article>
            
            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.5, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[100%] h-[288px] flex justify-center items-center bg-[url(/sectores/Clinicasycentroseducativos.webp)] bg-cover bg-center rounded-lg p-[20px]">
            
              <a href="" className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px] bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Clínicas y Centros Educativos Privados</a>

            </motion.article>

            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[100%] h-[288px] flex justify-center items-center bg-[url(/sectores/Sectorpublico.webp)] bg-cover bg-center rounded-lg p-[20px]">
            
              <a href="" className='text-white font-bold text-[2rem] text-center px-[30px] py-[10px]bg-white/10 border border-white/20 w-auto rounded-md backdrop-blur-sm '>Sector Público</a>

            </motion.article>  
          </div>
        </div>
      </section>

      <section className="relative md:p-[50px]">
            <div className="absolute inset-0">
              <Bgcirclemove/>
            </div>
            <div className="relative z-20 w-[100%] flex flex-col items-center gap-[50px]">
              <div className="flex justify-center py-[10px]">
                <div className=" w-auto text-center">
                  <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-bold text-[1.5rem] md:text-[3rem] border-b-4 border-[#A73918]">Confianza Que Respaldamos</motion.h2>
                </div>
              </div>
              <div className="w-[100%] flex justify-around flex-wrap sm:flex-nowrap px-[20px]">

                  <div className="flex flex-row gap-[10px] items-center">
                    <Iconoherramienta className="text-white"/>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-white font-bold text-[2rem] text">+200</span>
                      <span className="text-white font-light text-[1.5rem] text-center">instalaciones Confianza que Respaldamos</span>
                    </div>
                  </div>

                  <div className="flex flex-row gap-[10px] items-center w-[800px] sm:justify-center">
                    <Iconoclientes className="text-white"/>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-white font-light text-[1.5rem] text-center "> <span className="text-white font-bold text-[2rem]">500</span> Clientes atentidos</span>
                      <span className="text-white font-light text-[1.5rem] text-center"> <span className="text-white font-bold text-[2rem]">+20</span> años de experiencia</span>
                    </div>
                  </div>

                  <div className="flex flex-row gap-[10px] items-center">
                    <Iconolocation className="text-white"/>
                    <div className="flex items-center">
                      <span className="text-white font-light text-[1.5rem] text-center">Soporte local en <span className="text-white font-bold text-[2rem]">8 regiones del Perú</span> </span>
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
            dotSpacing={24}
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
            <div className=" w-auto text-center">
              <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[3rem] border-b-4 border-[#A73918]">Lo que dicen nuestros clientes</motion.h2>
            </div>
          </div>
          <div className="overflow-x-clip w-full h-[450px] flex flex-col justify-center">
            <ClientesCarousel/>
          </div>
        </div>
      </section>

     <section className="relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <Bgcta/>
        </div>
        <div className="relative z-10 flex items-center min-h-screen md:items-center justify-around flex-wrap p-[20px] md:p-0 gap-[30px]">
          <div className="w-full md:w-[55%] text-center flex flex-col gap-[32px]">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-bold text-[1.5rem] md:text-[35px]">¿LISTO PARA TRANSFORMAR TU NEGOCIO?</motion.h2>
            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-bold text-[1rem] md:text-[25px] p-[10px] md:p-[20px] border-4 rounded-[16px]">Recibe una cotización personalizada en menos de 24 horas</motion.span>
          </div>

          <div className="w-full md:w-auto p-0 md:p-[10px] flex justify-center">

            <motion.form initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full sm:w-[497px] flex flex-col gap-[24px]">

              <div className="flex flex-col sm:flex-row gap-[24px]">
                <div className="flex flex-col w-full gap-[8px]">
                  <label className="text-white" for="name">Nombre Completo</label>
                  <input className="bg-white px-[12px] py-[14px] rounded-[4px]" type="text" id="name" placeholder="Juan Pérez"></input>
                </div>
                <div className="flex flex-col w-full gap-[8px]">
                  <label className="text-white" for="number">Teléfono</label>
                  <input className="bg-white px-[12px] py-[14px] rounded-[4px]" type="tel" id="number" placeholder="+XXXXX"></input>
                </div>
              </div>

              <div className="flex flex-col gap-[8px]">
                <label className="text-white" for="email">Correo Electrónico</label>
                <input className="bg-white px-[12px] py-[14px] rounded-[4px]" type="email" id="email" placeholder="juan@empresa.com"></input>
              </div>

              <div className="flex flex-col sm:flex-row gap-[24px]">
                <div className="flex flex-col w-full gap-[8px]">
                  <label className="text-white" htmlFor="sector">Sector / Rubro</label>
                  <select className="bg-white px-[12px] py-[14px] rounded-[4px]" id="sector" name="sector" placeholder="Elige Opción">
                    <option className="text-[#6B7280]">Elige Opción</option>
                  </select>
                </div>
                <div className="flex flex-col w-full gap-[8px]">
                  <label className="text-white" htmlFor="empresa">Tamaño de empresa</label>
                  <select className="bg-white px-[12px] py-[14px] rounded-[4px]" id="empresa" name="empresa" placeholder="Elige Opción">
                    <option className="text-[#6B7280]">Elige Opción</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className="text-white gap-[8px]" for="message" >Mensaje</label>
                <textarea className="bg-white px-[12px] py-[14px] rounded-[4px] h-[128px]" id="message" name="message" placeholder="Cuéntanos tus retos de conectividad o energía..."></textarea>
              </div>
              <button className="text-white font-bold bg-[#00103E] py-[16px] rounded-[4px] cursor-pointer">Recibir cotización personalizada</button>
            </motion.form>

          </div>
        </div>
     </section>
      <Footer/>
    </>
  )
}

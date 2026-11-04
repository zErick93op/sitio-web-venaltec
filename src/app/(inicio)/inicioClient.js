'use client'

import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import EmblaCarousel from "../../components/Carousel"
import DotField from '../../components/DotField'
import Cardservicio from "../../components/Cardservicio"
import servicios from "../../data/servicios"
import LogosCarousel from "../../components/AutoScroll"
import IconoCheck from "../../../public/iconos/Iconocheck"
import Iconoclientes from "../../../public/iconos/Iconoclientes"
import Iconolocation from "../../../public/iconos/Iconolocation"
import Iconoherramienta from "../../../public/iconos/Iconoherramienta"
import ClientesCarousel from "../../components/AutoScrollClientes"
import Bgcta from "../../components/Bgcta"
import IconoFlecha from "../../../public/iconos/IconoFlecha"
import { motion } from "framer-motion"
import GradientWaves from "../../components/GradientWaves"
import { animate, useMotionValue, useTransform } from "framer-motion"
import { useEffect } from "react"
import { useState } from "react"
import { CircleAlert, RotateCw } from "lucide-react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"


export default function InicioCliente() {


  const count = useMotionValue(0)
  const segundoCount = useMotionValue(0)
  const tercerCount = useMotionValue(0)
  const cuantoCount = useMotionValue(0)
  const [startCounters, setStartCounters] = useState(false)
  const [flippedCards, setFlippedCards] = useState([false, false, false])

  const toggleCard = (index) => {
    setFlippedCards((prev) =>
      prev.map((item, i) => (i === index ? !item : item))
    )
  }

  const resetCard = (index) => {
    setFlippedCards((prev) =>
      prev.map((item, i) => (i === index ? false : item))
    )
  }

  const rounded = useTransform(count, latest => Math.round(latest))
  const segundoRounded = useTransform(segundoCount, latest => Math.round(latest))
  const tercerRounded = useTransform(tercerCount, latest => Math.round(latest))
  const cuartoRounded = useTransform(cuantoCount, latest => Math.round(latest))


  useEffect(() => {
    if (!startCounters) return

    count.set(0)
    segundoCount.set(0)
    tercerCount.set(0)
    cuantoCount.set(0)

    const controls = animate(count, 200, { duration: 5 })
    const segundoControls = animate(segundoCount, 500, { duration: 5 })
    const tercerControls = animate(tercerCount, 20, { duration: 5 })
    const cuartoControls = animate(cuantoCount, 8, { duration: 5 })

    return () => {
      controls.stop()
      segundoControls.stop()
      tercerControls.stop()
      cuartoControls.stop()
    }
  }, [startCounters, count, segundoCount, tercerCount, cuantoCount])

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
          <div className="relative z-10 flex flex-wrap justify-center gap-20 min-h-auto px-6 py-16">
            {servicios.slice(0, 4).map((servicio) => (
              <Cardservicio key={servicio.titulo} {...servicio} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative min-h-screen">
            <div className="absolute inset-0">
              <GradientWaves
              horizonColor="#163E73"
              waveColor="#264670"
              crestColor="#FFFFFF"
              speed={0.4}
              amplitude={2.5}
              waveScale={0.6}
              waveRatio={0.9}
              swell={35}
              turbulence={20}
              tilt={1.11}
              zoom={2.5}
              height={5.5}
              fogDepth={15}
              detail="medium"
              brightness={1}
              opacity={8}
              mouseInteraction
              parallaxStrength={0.5}
              grain
              grainIntensity={0.05}
            />
            </div>
            <div className="relative z-20 w-[100%] flex flex-col justify-center py-[10px]">
              <div className="flex justify-center py-[10px]">
                <div className=" w-auto text-center">
                  <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-bold text-[1.5rem] md:text-[3rem] border-b-4 border-[#A73918]">Paquetes Venaltec Total</motion.h2>
                </div>
              </div>
              <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-normal text-[1rem] md:text-[1.5rem] text-center">Todo en uno para tu MiPyme</motion.span>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 min-h-screen p-4 sm:p-6 md:p-8 xl:p-[50px] gap-6 sm:gap-8 xl:gap-[70px] place-items-stretch">

                <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="group relative w-full max-w-[412px] mx-auto [perspective:1200px]" onMouseLeave={() => resetCard(0)}>
                  <div className={`relative h-full w-full rounded-2xl transition-transform duration-[700ms] delay-150 [transform-style:preserve-3d] ${flippedCards[0] ? '[transform:rotateY(180deg)]' : ''}`}>
                    <div className="bg-white rounded-2xl border-2 border-[#1E4F91] flex flex-col min-h-[640px] md:min-h-[760px] xl:min-h-[896px] [backface-visibility:hidden]">
                      <div className="p-5 sm:p-[30px] flex flex-col border-b-2 border-[#F1F5F9] rounded-bl-2xl rounded-br-2xl relative overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center bg-[url(/carrusel-inicio/ImagenCarrusel2.webp)] rounded-[12px]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#163E73] via-[#264670]/89 to-[#6666]/0 rounded-[12px]"/>

                        <h3 className="relative z-10 text-white text-2xl font-bold">Venaltec</h3>
                        <span className="relative z-10 text-[#79BEFF] font-bold text-2xl">Conecta</span>
                        <span className="relative z-10 block w-[15%] border-[1.5px] border-[#79BEFF] mt-2"></span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="p-5 sm:p-[20px]">
                            <div className="flex flex-col gap-[9px]">
                              <span className="font-black text-[#444650]/90">IDEAL PARA</span>
                              <span className="text-[#163E73] font-semibold text-xl sm:text-2xl">Para empresas que necesitan mejorar su conectividad.</span>
                              <span className="px-[10px] py-[5px] inline-flex bg-[#C1C6D5]/50 font-light rounded-[9px] text-[#163E73] gap-[10px] w-fit text-sm sm:text-base"> <CircleAlert/> Puede incluir, según la evaluación</span>
                            </div>
                          </div>

                          <div className="p-5 sm:p-[20px]">
                            <ul className="flex flex-col gap-[15px]">
                              <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Evaluación de conectividad.</li>
                              <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Implementación de internet satelital mediante proveedores disponibles.</li>
                              <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Protección básica de la red.</li>
                              <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Opción de soporte y mantenimiento.</li>
                            </ul>
                          </div>
                        </div>
                        <div className="w-[100%] p-5 sm:p-[30px] mt-auto">
                          <div className="flex items-center gap-3">
                            <a className="flex items-center justify-center gap-[10px] bg-[#163E73] py-[12px] flex-1 font-bold text-white rounded-2xl" href="#">Solicita tu cotización <IconoFlecha/></a>
                            <button type="button" aria-label="Voltear tarjeta Conecta" onClick={() => toggleCard(0)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D1D5DB] text-[#4B5563] shadow-sm transition hover:bg-[#c4c9d1]">
                              <RotateCw className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#F8FAFC] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <img src="/imagenes-flipcard/Paquete1.webp" alt="Paquete Venaltec Conecta" className="absolute inset-0 h-full w-full object-contain object-center p-2" />
                    </div>
                  </div>
                </motion.article>

                <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="group relative w-full max-w-[412px] mx-auto [perspective:1200px]" onMouseLeave={() => resetCard(1)}>
                  <div className={`relative h-full w-full rounded-2xl transition-transform duration-[700ms] delay-150 [transform-style:preserve-3d] ${flippedCards[1] ? '[transform:rotateY(180deg)]' : ''}`}>
                    <div className="bg-white rounded-2xl border-2 border-[#A73918] flex flex-col relative min-h-[640px] md:min-h-[760px] xl:min-h-[896px] [backface-visibility:hidden]">
                      <div className="p-5 sm:p-[32px] bg-[#A73918]/10 border-b-2 border-[#F1F5F9] rounded-2xl relative ">
                        <div className="absolute inset-0 bg-cover bg-center bg-[url(/carrusel-inicio/ImagenCarrusel2.webp)] rounded-[12px]"/>
                        <div className="bsolute inset-0 bg-gradient-to-r from-[#163E73] via-[#264670]/89 to-[#6666]/0 rounded-[12px] absolute"/>

                        <h3 className="text-white text-2xl font-bold z-10 relative">Venaltec</h3>
                        <span className="text-2xl text-[#A73918] font-bold z-10 relative">Protege</span>
                        <span className="relative z-10 block w-[15%] border-[1.5px] border-[#A73918] mt-2"></span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="p-5 sm:p-[20px]">
                          <div className="flex flex-col gap-[9px]">
                            <span className="font-black text-[#444650]/90">IDEAL PARA</span>
                            <span className="text-[#163E73] font-semibold text-xl sm:text-2xl">Para empresas que necesitan cuidar sus equipos y su información.</span>
                            <span className="px-[10px] py-[5px] inline-flex bg-[#C1C6D5]/50 font-light rounded-[9px] text-[#163E73] gap-[10px] w-fit text-sm sm:text-base"> <CircleAlert className="text-[#A73918]"/> Puede incluir</span>
                          </div>
                        </div>
                        <div className="p-5 sm:p-[20px]">
                          <ul className="flex flex-col gap-[15px]">
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[#163E73] font-[400] text-[15px] sm:text-[18px]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#A73918]  inline mr-[10px]"/>Evaluación inicial de riesgos tecnológicos.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[#163E73] font-[400] text-[15px] sm:text-[18px]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#A73918]  inline mr-[10px]"/>Protección de equipos y cuentas, según el alcance contratado.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[#163E73] font-[400] text-[15px] sm:text-[18px]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#A73918]  inline mr-[10px]"/>Recomendaciones de seguridad.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[#163E73] font-[400] text-[15px] sm:text-[18px]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#A73918]  inline mr-[10px]"/>Respaldo de información, cuando esté incluido.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[#163E73] font-[400] text-[15px] sm:text-[18px]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#A73918]  inline mr-[10px]"/>Seguimiento y soporte mediante un servicio contratado.</li>
                          </ul>
                        </div>
                        <div className="w-[100%] p-5 sm:p-[30px] mt-auto">
                          <div className="flex items-center gap-3">
                            <a className=" flex items-center justify-center gap-[10px] py-[12px] flex-1 rounded-2xl bg-[#A73918] text-white font-bold " href="#">Solicita tu contización <IconoFlecha/></a>
                            <button type="button" aria-label="Voltear tarjeta Protege" onClick={() => toggleCard(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D1D5DB] text-[#4B5563] shadow-sm transition hover:bg-[#c4c9d1]">
                              <RotateCw className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#F8FAFC] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <img src="/imagenes-flipcard/Paquete2.webp" alt="Paquete Venaltec Protege" className="absolute inset-0 h-full w-full object-contain object-center p-2" />
                    </div>
                  </div>
                </motion.article>

                <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="group relative w-full max-w-[412px] mx-auto [perspective:1200px]" onMouseLeave={() => resetCard(2)}>
                  <div className={`relative h-full w-full rounded-2xl transition-transform duration-[700ms] delay-150 [transform-style:preserve-3d] ${flippedCards[2] ? '[transform:rotateY(180deg)]' : ''}`}>
                    <div className="bg-white rounded-2xl border-2 border-[#1E4F91] flex flex-col min-h-[640px] md:min-h-[760px] xl:min-h-[896px] [backface-visibility:hidden]">
                      <div className="p-5 sm:p-[30px] flex flex-col border-b-2 border-[#F1F5F9] rounded-bl-2xl rounded-br-2xl relative overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center bg-[url(/carrusel-inicio/ImagenCarrusel2.webp)] rounded-[12px]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#163E73] via-[#264670]/89 to-[#6666]/0 rounded-[12px]"/>

                        <h3 className="relative z-10 text-[#79BEFF] text-2xl font-bold">Continuidad</h3>
                        <span className="relative z-10 text-[#79BEFF] font-light text-2xl">360</span>
                        <span className="relative z-10 block w-[15%] border-[1.5px] border-[#79BEFF] mt-2"></span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="p-5 sm:p-[20px]">
                          <div className="flex flex-col gap-[9px]">
                            <span className="font-black text-[#444650]/90">IDEAL PARA</span>
                            <span className="text-[#163E73] font-semibold text-xl sm:text-2xl">Para empresas que necesitan integrar conectividad, protección y respaldo.</span>
                            <span className="px-[10px] py-[5px] inline-flex bg-[#C1C6D5]/50 font-light rounded-[9px] text-[#163E73] gap-[10px] w-fit text-sm sm:text-base"> <CircleAlert/> Puede combinar</span>
                          </div>
                        </div>
                        <div className="p-5 sm:p-[20px]">
                          <ul className="flex flex-col gap-[15px]">
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Conectividad empresarial.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Ciberseguridad gestionada.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Respaldo de información.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Evaluación de continuidad operativa.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Mantenimiento y soporte.</li>
                            <li className="border-b-2 border-[#C1C6D5]/50 pb-2.5 text-[15px] sm:text-[18px] font-[400] text-[#163E73]"><IconoCheck className="text-white w-[25px] h-[25px] p-1.5 rounded-full bg-[#163E73]  inline mr-[10px]"/>Energía autónoma para equipos seleccionados, cuando sea necesaria y técnicamente viable.</li>
                          </ul>
                        </div>
                        <div className="w-[100%] p-5 sm:p-[30px] mt-auto">
                          <div className="flex items-center gap-3">
                            <a className="flex items-center justify-center gap-[10px] bg-[#163E73] py-[12px] flex-1 font-bold text-white rounded-2xl" href="#">Solicita tu cotización <IconoFlecha/></a>
                            <button type="button" aria-label="Voltear tarjeta Continuidad" onClick={() => toggleCard(2)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D1D5DB] text-[#4B5563] shadow-sm transition hover:bg-[#c4c9d1]">
                              <RotateCw className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#F8FAFC] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <img src="/imagenes-flipcard/Paquete3.webp" alt="Paquete Continuidad 360" className="absolute inset-0 h-full w-full object-contain object-center p-2" />
                    </div>
                  </div>
                </motion.article>
              </div>
            </div>
      </section>


      <section className="relative min-h-[300px] bg-[url(/sectores/section_sectores.webp)] lg:min-h-auto lg:bg-none w-full bg-no-repeat bg-center bg-cover flex items-center justify-center z-0">
       <div className="w-full h-full hidden lg:block "><img src="/sectores/section_sectores.webp" /></div>
       <div className="absolute bg-gradient-to-b from-white from-0% to-[#060606] to-55% w-full h-full opacity-[20%] z-10"/>
       <span className="text-[#1E4F91] font-black text-[1.5rem] md:text-[3rem] border-b-4 border-[#A73918] absolute top-7 bg-white/10 rounded-[8px] z-90 block md:hidden">Sectores que Atendemos</span>
       <Link href="/sectores" className="absolute inline-flex items-center px-[32px] py-[16px] bg-white/10 rounded-[8px] border-1 border-white/20 cursor-pointer text-[32px] lg:text-[64px] font-medium text-white z-20 backdrop-blur-sm">CONOCE MAS <ArrowRight className="w-[29px] h-[29px] h-[] lg:w-[49px] lg:h-[49px]" /></Link>
      </section>

      <motion.section
        onViewportEnter={() => setStartCounters(true)}
        onViewportLeave={() => setStartCounters(false)}
        viewport={{ once: false, amount: 0.5 }}
        className="relative md:p-[50px]"
      >
            <div className="absolute inset-0">
              <GradientWaves
              horizonColor="#163E73"
              waveColor="#264670"
              crestColor="#FFFFFF"
              speed={0.4}
              amplitude={2.5}
              waveScale={0.6}
              waveRatio={0.9}
              swell={35}
              turbulence={20}
              tilt={1.11}
              zoom={2.5}
              height={5.5}
              fogDepth={15}
              detail="medium"
              brightness={1}
              opacity={8}
              mouseInteraction
              parallaxStrength={0.5}
              grain
              grainIntensity={0.05}
            />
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
                      <span className="text-white font-bold text-[2rem] text">+<motion.span>{rounded}</motion.span></span>
                      <span className="text-white font-light text-[1.5rem] text-center">instalaciones Confianza que Respaldamos</span>
                    </div>
                  </div>

                  <div className="flex flex-row gap-[10px] items-center w-[800px] sm:justify-center">
                    <Iconoclientes className="text-white"/>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-white font-light text-[1.5rem] text-center "> <span className="text-white font-bold text-[2rem]"><motion.span>{segundoRounded}</motion.span></span> Clientes atentidos</span>
                      <span className="text-white font-light text-[1.5rem] text-center"> <span className="text-white font-bold text-[2rem]">+<motion.span>{tercerRounded}</motion.span></span> años de experiencia</span>
                    </div>
                  </div>

                  <div className="flex flex-row gap-[10px] items-center">
                    <Iconolocation className="text-white"/>
                    <div className="flex items-center">
                      <span className="text-white font-light text-[1.5rem] text-center">Soporte local en <span className="text-white font-bold text-[2rem]"><motion.span>{cuartoRounded}</motion.span> regiones del Perú</span> </span>
                    </div>
                  </div>

              </div>
              <div className="w-full overflow-x-clip">
                <LogosCarousel />
              </div>
            </div>
      </motion.section>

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

     <section className="relative min-h-screen" id="cotizacion">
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

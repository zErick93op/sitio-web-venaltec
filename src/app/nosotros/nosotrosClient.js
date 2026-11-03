'use client'

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import IconoGrupopersonitas from "../../../public/iconos/IconoGrupopersonitas";
import Iconoescudocheck from "../../../public/iconos/Iconoescudocheck";
import IconoFoco from "../../../public/iconos/IconoFoco";
import Iconoaudifono from "../../../public/iconos/Iconoaudifono";
import IconoOjos from "../../../public/iconos/IconoOjos";
import Iconoherramienta from "../../../public/iconos/Iconoherramienta";
import Iconoclientes from "../../../public/iconos/Iconoclientes";
import Iconolocation from "../../../public/iconos/Iconolocation";
import DotField from "@/components/DotField";
import { motion } from "framer-motion"
import { useEffect, useState } from "react";
import { animate, useMotionValue, useTransform } from "framer-motion"


export default function NosotrosClient(){

    //Contador de 0 en los numeros correspodientes en la section "Confianza que respaldamos"

    //Inicializa el contador a 0
    const primerCount = useMotionValue(0)
    const segundoCount = useMotionValue(0)
    const tercerCount = useMotionValue(0)
    const cuartoCount = useMotionValue(0)
    //
    const [startCounters, setStartCounters] = useState(false)

    // usamos "useTransform" para que redonde hacia el ultimo numero mientras se anima
    const primerRounded = useTransform(primerCount, latest => Math.round(latest))
    const segundoRounded = useTransform(segundoCount, latest => Math.round(latest))
    const tercerRounded = useTransform(tercerCount, latest => Math.round(latest))
    const cuartoRounded = useTransform(cuartoCount, latest => Math.round(latest))

    //Inicia la animación cuando el componente se monte utilizando "animate" la funcion de motion

    useEffect (() =>{
        if (!startCounters) return

        primerCount.set(0)
        segundoCount.set(0)
        tercerCount.set(0)
        cuartoCount.set(0)

        const primerControls = animate(primerCount, 200, {duration: 2})
        const segundoControls = animate(segundoCount, 500, {duration: 2})
        const tercerControls = animate(tercerCount, 20, {duration: 2})
        const cuartoControls = animate(cuartoCount, 8, {duration: 2})



        return () => {
            primerControls.stop()
            segundoControls.stop()
            tercerControls.stop()
            cuartoControls.stop()
        }
    }, [startCounters, primerCount, segundoCount, tercerCount, cuartoCount])


    return(
        <>
        <Navbar/>
        <main className="relative">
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

        <div className="relative">
            <section className="w-full flex flex-col justify-center items-center min-h-auto">
                <div className="w-full max-w-[1200px] px-[40px] py-12 md:py-[80px] flex flex-col gap-10">

                    <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="w-full flex justify-center"><h1 className="text-[40px] text-[#1E4F91] font-bold border-b-4 border-[#A73918]">Nosotros</h1></motion.span>

                    <div className="grid grid-cols-1 sm:flex sm:flex-row">
                        <div className="sm:border-r-5 sm:border-[#1E4F91] sm:pr-[20px] sm:py-[10px] flex flex-col gap-[10px]">
                            <div>
                                <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="text-[#00103E] text-[40px] font-bold text-center">Nuestra</motion.h2>
                                <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="text-[#1E4F91] text-[64px] font-bold">Trayectoria</motion.span>
                            </div>
                            <div>
                                <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.8, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="text-[#1E4F91] text-[24px] font-medium text-justify">
                                    Con más de 20 años de experiencia, un equipo de profesionales dedicados y un enfoque centrado en la protección de la información, hemos sido parte del crecimiento y seguridad digital de empresas en Perú y América Latina. Nuestra larga trayectoria es nuestra mejor carta de presentación.
                                </motion.p>
                            </div>
                        </div>
                        <div className="sm:pl-[20px] sm:py-[10px] flex flex-col gap-[10px]">
                            <div>
                                <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="text-[#00103E] text-[40px] font-bold text-center">Nuestro</motion.h2>
                                <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="text-[#1E4F91] text-[64px] font-bold">Propósito</motion.span>
                            </div>
                            <div>
                                <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.8, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }}  className="text-[#1E4F91] text-[24px] font-medium text-justify">
                                    Empoderar a las micro, pequeñas y medianas empresas de Perú y América Latina para prosperar en la era digital, brindando soluciones integrales y accesibles de ciberseguridad y gestión tecnológica que protejan su futuro, impulsen su crecimiento y garanticen su competitividad en un mundo cada vez más conectado.
                                </motion.p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            <section className="w-full flex flex-col justify-center items-center min-h-auto">
                <div className="w-full max-w-[1200px] px-5 md:px-8 py-12 md:py-[80px] flex flex-col gap-10">

                    <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="w-full flex justify-center"><h2 className="text-[#1E4F91] text-[40px] font-bold border-b-4 border-[#A73918]" >Nuestros Valores</h2></motion.span>
                
                    <div className="flex flex-row justify-center items-center flex-wrap gap-[40px]">

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className=" w-[100%] sm:w-[40%] lg:w-[536px] flex flex-col gap-[43px] items-center">
                            <h3 className="text-[#1E4F91] text-[36px] font-semibold">Cercanía</h3>
                            
                            <div className="bg-[#1E4F91] p-[10px] rounded-tl-[16px] rounded-br-[16px]">
                                <IconoGrupopersonitas className="text-white"/>
                            </div>

                            <p className="text-[#00103E] text-[20px] font-medium text-center leading-[33px]">Entendemos tus necesidades porque estamos cerca de tu negocio. Nuestro enfoque personalizado asegura que cada solución esté diseñada pensando en tus objetivos y retos específicos.</p>
                        </motion.article>

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className=" w-full sm:w-[40%] lg:w-[536px] flex flex-col gap-[43px] items-center">
                            <h3 className="text-[#1E4F91] text-[36px] font-semibold">Confiabilidad</h3>

                            <div className="bg-[#1E4F91] p-[10px] rounded-tl-[16px] rounded-br-[16px]">
                                <Iconoescudocheck className="h-[64px] w-[61px]"/>
                            </div>

                            <p className="text-[#00103E] text-[20px] font-medium text-center leading-[33px]">Nuestra prioridad es ser un socio de confianza para tu negocio. Cumplimos con lo prometido, garantizando servicios estables y seguros que respaldan tus operaciones diarias.</p>
                        </motion.article>

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.8, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="w-full sm:w-[40%] lg:w-[536px] flex flex-col gap-[43px] items-center">
                            <h3 className="text-[#1E4F91] text-[36px] font-semibold">Innovación</h3>

                            <div className="bg-[#1E4F91] p-[10px] rounded-tl-[16px] rounded-br-[16px]">
                                <IconoFoco/>
                            </div>

                            <p className="text-[#00103E] text-[20px] font-medium text-center leading-[33px]">Nos mantenemos a la vanguardia tecnológica para ofrecerte herramientas y soluciones modernas que impulsen tu crecimiento y competitividad.</p>
                        </motion.article>
                        
                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.10, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="w-full sm:w-[40%] lg:w-[536px] flex flex-col gap-[43px] items-center"> 
                            <h3 className="text-[#1E4F91] text-[36px] font-semibold">Soporte continuo</h3>

                            <div className="bg-[#1E4F91] p-[10px] rounded-tl-[16px] rounded-br-[16px]">
                                <Iconoaudifono className="h-[64px] w-[61px]"/>
                            </div>

                            <p className="text-[#00103E] text-[20px] font-medium text-center leading-[33px]">Estamos contigo en cada paso. Nuestro equipo está disponible para resolver tus dudas y brindar soporte técnico cuando lo necesites, asegurando que nunca te sientas solo.</p>
                        </motion.article>

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.12, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="w-full sm:w-[40%] lg:w-[536px] flex flex-col gap-[43px] items-center">
                            <h3 className="text-[#1E4F91] text-[36px] font-semibold">Transparencia</h3>

                            <div className="bg-[#1E4F91] p-[10px] rounded-tl-[16px] rounded-br-[16px]">
                                <IconoOjos className="h-[64px] w-[61px]"/>
                            </div>

                            <p className="text-[#00103E] text-[20px] font-medium text-center leading-[33px]">Nos comunicamos de manera clara y directa. Ofrecemos información detallada y sin sorpresas, para que siempre sepas exactamente lo que estás obteniendo y por qué es importante para tu negocio.</p>
                        </motion.article>

                    </div>
                </div>
            </section>

            <motion.section
                onViewportEnter={() => setStartCounters(true)}
                onViewportLeave={() => setStartCounters(false)}
                viewport={{ once: false, amount: 0.5 }}
                className="w-full min-h-[448px] flex flex-col justify-center items-center"
            >
                <div className="w-full max-w-[1200px] px-5 md:px-8 py-12 md:py-[80px] flex flex-col gap-10 flex-wrap">
                    <div className="flex flex-col gap-[50px] sm:flex-row sm:justify-between items-center flex-wrap">
                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.10, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center w-[33%]">
                            <Iconoherramienta className="h-[100px] w-[100px] text-[#1E4F91]"/>
                            <div className="flex flex-col text-center text-[#1E4F91]">
                                <span className="text-[40px]"><strong>+<motion.span>{primerRounded}</motion.span></strong></span>
                                <span className="text-[40px] font-normal leading-[40px]">instalaciones Confianza que Respaldamos</span>
                            </div>
                        </motion.article>  
                    
                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.10, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center w-[33%] ">
                            <Iconoclientes className="h-[100px] w-[100px] text-[#1E4F91]"/>
                            <div className="flex flex-col text-center text-[#1E4F91] gap-[14px]">
                                <span className="text-[40px] leading-[40px]"><strong><motion.span>{segundoRounded}</motion.span></strong> <span className="font-normal">Clientes atendidos</span></span>
                                <span className="text-[40px] leading-[40px] w-[93%]"><strong>+<motion.span>{tercerRounded}</motion.span></strong> <span className="font-normal">años experencia</span></span>
                            </div>
                        </motion.article>
                    
                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.10, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center w-[23%]">
                            <Iconolocation className="h-[100px] w-[100px] text-[#1E4F91]"/>
                            <div className="text-center text-[#1E4F91]">
                                <span className="text-[40px] font-normal leading-[40px]">Soporte local en <strong className="font-bold"><motion.span>{cuartoRounded}</motion.span> regiones del Perú</strong></span>
                            </div>
                        </motion.article>
                    </div>
                </div>
            </motion.section>
        </div>
        </main>
        <Footer/>
        </>
    );
};
'use client'

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import DotField from "../../components/DotField";
import Cardservicio from "../../components/Cardservicio"
import servicios from "@/data/servicios";
import IconoFlecha from "../../../public/iconos/IconoFlecha";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion"

export default function SolucionesClient() {
    return (
        <>
        <Navbar/>
        <main className="relative min-h-screen">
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
            <div className="relative z-10 md:p-[50px]">
                <div className="relative z-20 w-[100%] flex justify-center py-[10px] px-5">
                    <div className="w-auto text-center">
                        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.1, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="border-b-4 border-[#A73918] text-[#1E4F91] font-bold text-[1.5rem] md:text-[3rem]  w-fit">Soluciones integradas que trabajan juntas</motion.h2>
                    </div>
                </div>
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 place-items-center min-h-screen px-6 py-16">
                    {servicios.map((servicio) => (
                        <Cardservicio key={servicio.titulo} {...servicio} />
                    ))}

                    
                      {/* Este div lo puse fuera del .map del componente Cardservicio ya que no me deja modoficar con exactitud este item dentro del grid para ponerlo al medio, ahora que lo hice de forma manual creando un div y dentro del article ya me dejo ponerlo al medio.. */}  

                    <div className="lg:col-span-2 flex justify-center">
                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white border-1 border-[#E2E8F0] rounded-[30px] px-[23px] py-[20px] flex flex-col gap-[30px] items-center relative w-full sm:w-[463px] sm:h-auto">
                            <h3 className=" text-[#1A1C1C] text-[1.5rem] sm:text-[2rem] text-center font-bold">Proyectos Especiales e Infraestructura TIC<span className="text-[1rem] pl-[2px] font-bold"></span></h3>

                            <div className="relative w-full h-[204px] overflow-hidden rounded-[30px]">
                                <Image className="rounded-[30px] object-cover object-position-bottom" src="/servicios/P_ESP.webp" alt="Proyectos Especiales e Infraestructura TIC" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"/>
                            </div>
                                <p className="text-[#444650] text-center">Diseñamos e implementamos proyectos tecnológicos a medida: desde infraestructura de red y servidores hasta soluciones en la nube y sistemas especiales.</p>
                            <div className="absolute -bottom-10 left50 flex justify-center ">
                                <Link className="inline-flex items-center gap-2 bg-[#1E4F91] px-[17px] md:px-[32px] py-[17px] text-white rounded-[10px] w-[100%] text-center" href="/soluciones/proyectos-especiales-e-infraestructura-tic">
                                    <span>Proyectos Especiales e Infraestructura TIC</span>
                                    <IconoFlecha/>
                                </Link>
                            </div>
                        </motion.article>
                    </div>

                </div>
            </div>
        </main>
        <Footer/>
        </>
    );
}
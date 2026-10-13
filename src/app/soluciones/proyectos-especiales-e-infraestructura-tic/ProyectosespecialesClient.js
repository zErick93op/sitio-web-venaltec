'use client'

import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import Link from "next/link";
import { motion } from "framer-motion";
import BgGracient from "../../../components/BgGracient";
import CardSubservicio from "@/components/CardSubservicio";
import IconoCable from "../../../../public/iconos/IconoCable";
import IconoCamera from "../../../../public/iconos/IconoCamera";
import IconoWifi from "../../../../public/iconos/IconoWifi";
import IconoServer from "../../../../public/iconos/IconoServer";
import IconoFoco from "../../../../public/iconos/IconoFoco";
import IconoCpu from "../../../../public/iconos/IconoCpu";
import DotField from "../../../components/DotField";
import IconoFactoria from "../../../../public/iconos/IconoFactoria";
import IconoGobiernolocales from "../../../../public/iconos/IconoGobiernolocales";
import IconoNetwork from "../../../../public/iconos/IconoNetwork";

const cta = {
    titulo: "Te presentamos una solución Integral",
    solicitar: "Cuéntanos tu proyecto"
}
const Cardsbservicio = [
    {
        titulo:"Cableado Estructurado",
        texto:"Instalamos redes internas profesionales y ordenadas para tu local o oficina.",
        badge1:"",
        badge2:"",
        icon: <IconoCable className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Redes Wi-Fi Empresariales",
        texto:"Cobertura WiFi estable y segura en toda tu instalación.",
        badge1:"",
        badge2:"",
        icon: <IconoWifi className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"IoT / AIoT Rural",
        texto:"Monitoreo inteligente de cultivos, ganado, temperatura o humedad mediante sensores.",
        badge1:"",
        badge2:"",
        icon: <IconoCpu className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Edge Data Center para zonas remotas",
        texto:"Pequeños centros de datos locales para procesar información sin depender totalmente de internet.",
        badge1:"",
        badge2:"",
        icon: <IconoServer className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Videovigilancia Avanzada",
        texto:"Sistemas de cámaras de alto rendimiento integrados con IA.",
        badge1:"",
        badge2:"",
        icon: <IconoCamera className="p-[10px] bg-white/10 border-white border-1 rounded-[16px] w-[70px] h-[70px] text-white"/>
    },
    {
        titulo:"Otros Proyectos Tecnológicos",
        texto:"Cualquier solución personalizada que tu negocio requiera.",
        badge1:"",
        badge2:"",
        icon: <IconoFoco className="p-[10px] bg-white/10 border-white border-1 rounded-[16px] w-[70px] h-[70px] text-white"/>
    }
]


export default function Proyectosespeciales() {
    return (
        <>
        <Navbar/>
        <main>
            <section className="min-h-screen relative">
                <HeroSolutions/>
                <div className="flex flex-row flex-wrap absolute w-full h-full p-[20px] md:p-[50px]">
                    <div className="flex flex-col gap-[30px] md:gap-[50px] w-full md:w-[100%] text-right">
                        <div className="w-full flex justify-end">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[100%] py-[10px] bg-white/10 text-center border-1 border-white/10 rounded-sm">
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[66px] font-bold text-white"> Proyectos Especiales e Infraestructura TIC</h1>
                            </motion.div>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[1.25rem] md:text-[35px] text-center sm:text-right font-bold text-white">Soluciones a medida para proyectos complejos.</motion.span>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[70%] text-[1rem] md:text-[20px] font-light text-white"></motion.span>
                        </div>
                    </div>
                </div>
            </section>
            <section className="relative min-h-screen p-[40px] flex flex-col gap-[32px]">
                <BgGracient/>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className=" w-full text-white font-bold flex flex-col items-center">
                    <h2 className="p-[15px] bg-white/4 border-white border-1 rounded-[25px] w-fit">S E R V I C I O S</h2>
                </motion.div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-row flex-wrap gap-[30px] justify-center">
                    {Cardsbservicio.map((Cardsbservicio) => (
                        <CardSubservicio key={Cardsbservicio.titulo} {...Cardsbservicio} />
                    ))}
                </motion.div>
            </section>


            <section className="min-h-full relative flex flex-col justify-center items-center">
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
                <div className="relative z-10 md:p-[50px] w-full">
                    <div className="relative z-20 w-[100%] flex justify-center py-5">
                        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[1rem] w-fit border-b-2 border-[#A73918]">B E N E F I C I O S</motion.h2>
                    </div>
                </div>
                <div className="relative z-20 flex flex-col w-full sm:flex-row justify-center gap-[40px] px-[50px] pb-[50px] flex-wrap">

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center gap-[20px]">
                            <div className="w-[100px] h-[100px] bg-white  border border-white/20 rounded-[20px] flex items-center justify-center inset-shadow-sm">
                                <IconoGobiernolocales/>
                            </div>
                            <h3 className="text-[#00103E] font-semibold text-[1.5rem]">Gobierno Locales</h3>
                        </motion.article>

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center gap-[20px]">
                            <div className="w-[100px] h-[100px] bg-white border border-white/20 rounded-[20px] flex items-center justify-center inset-shadow-sm">
                                <IconoFactoria/>
                            </div>
                            <h3 className="text-[#00103E] font-semibold text-[1.5rem]">Agroindustria Grande</h3>
                        </motion.article>

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.5, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center gap-[20px]">
                            <div className="w-[100px] h-[100px] bg-white border border-white/20 rounded-[20px] flex items-center justify-center inset-shadow-sm">
                                <IconoNetwork/>
                            </div>
                            <h3 className="text-[#00103E] font-semibold text-[1.5rem]">Proyectos Infraestructura</h3>
                        </motion.article>

                    </div>
            </section>
            
            <section className="min-h-[55vh] relative">
                <div className="absolute inset-0">
                    <Bgcta/>
                </div>
                <div className="absolute h-full w-full flex flex-col items-center justify-center gap-[10px]">
                    <motion.h4 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-bold text-[40px] text-center">{cta.titulo}</motion.h4>
                    <Link href="/soluciones/conectividad-satelital" className="text-white text-[32px] font-bold py-[20px] bg-white/5 border-1 border-white rounded-lg backdrop-blur-sm shadow-[22px_22px_0_rgba(0,0,0,0.25)] w-[90%] md:w-[70%] text-center">{cta.solicitar}</Link>
                </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
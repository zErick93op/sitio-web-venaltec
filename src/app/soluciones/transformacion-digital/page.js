'use client'

import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import BgGracient from "../../../components/BgGracient";
import { motion } from "framer-motion";
import CardSubservicio from "../../../components/CardSubservicio";
import IconoPaper from "../../../../public/iconos/IconoPaper";
import IconoRobot from "../../../../public/iconos/IconoRobot";
import IconoDospersonitas from "../../../../public/iconos/IconoDospersonitas";
import IconoCode from "../../../../public/iconos/IconoCode";
import IconoCloud from "../../../../public/iconos/IconoCloud";
import DotField from "@/components/DotField";
import IconoDatabase from "../../../../public/iconos/IconoDatabase";
import IconoWallet from "../../../../public/iconos/IconoWallet";
import IconoTrendingup from "../../../../public/iconos/IconoTrendingup";


// titulo, texto, badge1, badge2

const Cardsbservicio = [
    {
        titulo:"Implementación de sistemas Paperless ",
        texto:"Elimina el uso excesivo de papel con documentos digitales firmados electrónicamente y organizados. ",
        badge1:"Google Workspace",
        badge2:"Microsoft 365",
        icon: <IconoPaper className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Automatización de procesos (RPA) ",
        texto:"Automatizamos tareas repetitivas (facturación, reportes, control de inventario) para que ahorres tiempo y reduzcas errores. ",
        badge1:"",
        badge2:"",
        icon: <IconoRobot className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Herramientas de colaboración remota ",
        texto:"Configuramos Teams, WhatsApp Business y otras herramientas para que tu equipo trabaje coordinado, aunque esté en zonas rurales.  ",
        badge1:"",
        badge2:"",
        icon: <IconoDospersonitas className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Desarrollo de soluciones a medida ",
        texto:"Creamos aplicaciones o sistemas sencillos adaptados exactamente a las necesidades de tu negocio. ",
        badge1:"",
        badge2:"",
        icon: <IconoCode className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Migración a la Nube ",
        texto:"Lleva tus archivos, correos y herramientas de trabajo a la nube de forma segura y accesible desde cualquier lugar. ",
        badge1:"",
        badge2:"",
        icon: <IconoCloud className="p-[10px] bg-white/10 border-white border-1 rounded-[16px] w-[70px] h-[70px] text-white"/>
    }
]

export default function Tranformaciondigital() {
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
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Transformación Digital para MiPymes</h1>
                            </motion.div>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[1.25rem] w-[70%] md:text-[35px] text-center sm:text-right font-bold text-white">Te acompañamos en tu proceso de modernización sin complicaciones. </motion.span>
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
                <span className="p-[15px] bg-white/4 border-white border-1 rounded-[25px] w-fit">S E R V I C I O S</span>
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
                                <IconoTrendingup/>
                            </div>
                            <h3 className="text-[#00103E] font-semibold text-[1.5rem]">Mayor Productividad</h3>
                        </motion.article>

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center gap-[20px]">
                            <div className="w-[100px] h-[100px] bg-white border border-white/20 rounded-[20px] flex items-center justify-center inset-shadow-sm">
                                <IconoWallet/>
                            </div>
                            <h3 className="text-[#00103E] font-semibold text-[1.5rem]">Reducción de Costos</h3>
                        </motion.article>

                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.5, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col items-center gap-[20px]">
                            <div className="w-[100px] h-[100px] bg-white border border-white/20 rounded-[20px] flex items-center justify-center inset-shadow-sm">
                                <IconoDatabase/>
                            </div>
                            <h3 className="text-[#00103E] font-semibold text-[1.5rem]">Decisiones Basada en Datos</h3>
                        </motion.article>

                    </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
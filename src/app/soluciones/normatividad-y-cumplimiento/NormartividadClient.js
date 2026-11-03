'use client'

import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import Link from "next/link";
import { motion } from "framer-motion";
import BgGracient from "../../../components/BgGracient";
import CardSubservicio from "@/components/CardSubservicio";
import Iconoescudocheck from "../../../../public/iconos/Iconoescudocheck";
import IconoGrupopersonitas from "../../../../public/iconos/IconoGrupopersonitas";
import IconoHojasegura from "../../../../public/iconos/IconoHojasegura";
import IconoPersonitacheck from "../../../../public/iconos/IconoPersonirtacheck";
import IconoHojacheck from "../../../../public/iconos/IconoHojacheck";

const cta = {
    titulo: "Guía de Cumplimiento Ley  29733 + Solicita OPD Tercerizado.",
    solicitar:"Descarga gratis"
}
const Cardsbservicio = [
    {
        titulo:"Diagnóstico de cumplimiento",
        texto:"Revisamos tu situación actual frente a la Ley 29733 y otras normativas.",
        badge1:"",
        badge2:"",
        icon: <Iconoescudocheck className="p-[10px] bg-white/10 border-white border-1 rounded-[16px] w-[70px] h-[70px]"/>
    },
    {
        titulo:"Implementación de Políticas de Privacidad",
        texto:"Redactamos y ponemos en marcha las políticas que tu empresa necesita.",
        badge1:"",
        badge2:"",
        icon: <IconoHojasegura className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Oficial de Protección de Datos (OPD) Tercerizado",
        texto:"Te asignamos un experto que actúa como tu Oficial de Protección de Datos sin necesidad de contratar personal adicional.",
        badge1:"",
        badge2:"",
        icon: <IconoPersonitacheck className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Capacitación Obligatoria",
        texto:"Entrenamos a todo tu equipo de forma práctica y sencilla",
        badge1:"Presencial",
        badge2:"Asíncronico",
        icon: <IconoGrupopersonitas className="p-[10px] bg-white/10 border-white border-1 rounded-[16px] text-white"/>
    },
    {
        titulo:"Auditorías Internas",
        texto:"Realizamos revisiones periódicas para mantenerte siempre al día y evitar sanciones.",
        badge1:"",
        badge2:"",
        icon: <IconoHojacheck className="p-[10px] bg-white/10 border-white border-1 rounded-[16px] w-[70px] h-[70px] text-white"/>
    }
]

export default function Normativacumplimiento() {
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
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Cumplimiento Normativo Simplificado</h1>
                            </motion.div>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[1.25rem] w-[65%] md:text-[35px] text-center sm:text-center font-bold text-white">Te ayudamos a cumplir con todas las obligaciones legales de forma sencilla y sin contratar personal extra.</motion.span>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[40%] text-[1rem] md:text-[20px] font-light text-white p-[10px] bg-white/10 backdrop-blur-sm rounded-2xl">Ley N° 29733 de Protección de Datos Personales.</motion.span>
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
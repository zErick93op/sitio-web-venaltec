'use client'

import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import Link from "next/link";
import { motion } from "framer-motion";
import BgGracient from "../../../components/BgGracient";
import CardSubservicio from "../../../components/CardSubservicio";
import IconoEscudoCura from "../../../../public/iconos/IconoEscudocura";
import IconoAntena from "../../../../public/iconos/IconoAntena";
import IconoServercrash from "../../../../public/iconos/IconoServercrash";
import IconoDatabasebackup from "../../../../public/iconos/IconoDatabasebackup";

const cta = {
    titulo:"Asegura la continuidad de tu empresa",
    solicitar: "Solicita tu Plan de Continuidad Personalizado"
}

const Cardsbservicio = [
    {
        titulo:"Planes BCP (Business Continuity Planning)",
        texto:"Planificamos para que tu negocio siga funcionando, aunque ocurra un imprevisto.",
        badge1:"",
        badge2:"",
        icon: <IconoEscudoCura className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Planes DRP (Disaster Recovery Plan)",
        texto:"Procedimientos para recuperar rápidamente la información y operaciones después de un incidente.",
        badge1:"",
        badge2:"",
        icon: <IconoServercrash className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Backups Híbridos (locas + nube)",
        texto:"Copias de seguridad automáticas en dos lugares para máxima protección.",
        badge1:"",
        badge2:"",
        icon: <IconoDatabasebackup className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    },
    {
        titulo:"Sistema de respaldo energético y de conectividad",
        texto:"Combinamos energía solar y Comunicación Satelital para que nunca te quedes sin luz ni internet.",
        badge1:"",
        badge2:"",
        icon: <IconoAntena className="p-[10px] bg-white/10 border-white border-1 rounded-[16px]"/>
    }
]

export default function Continuidadnegocios() {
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
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[60px] font-bold text-white">Continuidad de Negocios y Recuperación de datos</h1>
                            </motion.div>
                        </div>
                        <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[1.25rem] md:text-[35px] text-center sm:text-right font-bold text-white">Tu negocio no se detiene ante imprevistos.</motion.span>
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
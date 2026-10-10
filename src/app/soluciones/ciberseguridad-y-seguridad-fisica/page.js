'use client'

import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import Link from "next/link";
import { motion } from "framer-motion";
import Iconoescudo from "../../../../public/iconos/Iconoescudo";
import BgGracient from "../../../components/BgGracient"
import Iconoaudifono from "../../../../public/iconos/Iconoaudifono";
import Iconoescudocheck from "../../../../public/iconos/Iconoescudocheck";
import IconoCloud from "../../../../public/iconos/IconoCloud";
import IconoPersonita from "../../../../public/iconos/IconoPersonita";
import IconoRelojalerta from "../../../../public/iconos/IconoRelojalerta";
import IconoCandado from "../../../../public/iconos/IconoCandado";
import IconoEscudopersona from "../../../../public/iconos/IconoEscudopersona";

const cta = {
    titulo: "Protege tu negocio hoy...",
    solicitar: "Solicita evaluación de seguridad gratuita"
}

const esencial = [
  { titulo: "Firewall Gestionado", descripcion: "Controla y filtra el tráfico de internet, bloqueando accesos no autorizados." },
  { titulo: "Firewall Gestionado", descripcion: "Protege tu red perimetral con reglas actualizadas y monitoreo continuo." },
  { titulo: "Antivirus Empresarial (EDR)", descripcion: "Detecta y responde en tiempo real a virus, malware y comportamientos sospechosos en tus computadoras." },
  { titulo: "Protección contra Ransomware", descripcion: "Evita que tus archivos sean secuestrados y encriptados por ciberdelincuentes." },
]

export default function Proteccion() {
    return (
        <>
        <Navbar/>
        <main>
            <section className="min-h-screen relative">
                <HeroSolutions/>
                <div className="flex flex-row flex-wrap absolute w-full h-full p-[20px] md:p-[50px]">
                    <div className="flex flex-col gap-[30px] md:gap-[50px] w-full md:w-[100%] text-right">
                        <div className="w-full flex justify-end">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[80%] py-[10px] px-[50px] bg-white/10 text-left border-1 border-white/10 rounded-sm">
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Protección Integral: Ciberseguridad + Seguridad Física</h1>
                            </motion.div>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className=" w-[70%] text-[1.25rem] md:text-[35px] text-center sm:text-right font-bold text-white">Protegemos tu negocio de amenazas digitales y físicas con soluciones prácticas y a tu medida.</motion.span>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[70%] text-[1rem] md:text-[20px] font-light text-white"></motion.span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ciberseguridad Esencial */}
            <section className=" py-[80px] px-[20px] md:px-[80px] bg-[#F9F9F8]">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className=" mb-[50px] w-full flex flex-col justify-center items-center">
                    <h2 className="text-center w-fit text-[#00103E]  border-b-4 border-[#A73918] font-semibold text-[1.5rem] md:text-[2rem] ">Ciberseguridad Esencial</h2>
                </motion.div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col md:flex-row items-center gap-[40px] max-w-[1100px] mx-auto">
                    <div className="w-full md:w-[60%] flex justify-center">
                        <img src="/servicios/proteccion-integral/imagenesection1.png" alt="Ciberseguridad Esencial" className="w-full max-w-[652px]"/>
                    </div>
                    <div className="w-full md:w-[50%] grid grid-cols-1 sm:grid-cols-[314px_314px] gap-[20px]">
                        {esencial.map((item, i) => (
                            <motion.article key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="p-[20px] bg-white flex flex-col gap-[15px] border border-[#E2E8F0] rounded-[16px]">
                                <div className="p-[12px] border border-[#1E4F91] w-[45px] rounded-sm flex justify-center items-center">
                                    <Iconoescudo/>
                                </div>
                                <div>
                                    <h3 className="text-[#1A1C1C] font-medium text-[1.1rem] mb-[8px]">{item.titulo}</h3>
                                    <span className="text-[#5B6B7A] text-[0.85rem] leading-relaxed">{item.descripcion}</span>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* MSSP */}
            <section className=" min-h-full relative py-[80px] px-[20px] md:px-[80px] overflow-hidden flex flex-col items-center justify-center">
                <BgGracient/>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-[50px] max-w-[1100px] mx-auto">
                    <div className="w-full md:w-[45%]  flex justify-center">
                        <motion.img initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} src="/servicios/proteccion-integral/imagensection2.png" alt="MSSP" className=" w-full max-w-[600px] rounded-xl"/>
                    </div>

                    <div className="w-full md:w-[50%] flex flex-col gap-[43px]">
                        <div className="w-full flex justify-center ">
                            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center text-white border-b-4 border-[#A73918] w-fit font-semibold text-[1.5rem] md:text-[2rem]">MSSP</motion.h2>
                        </div>
                        
                        <div className="w-full">
                            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white text-[0.95rem] md:text-[1.1rem] font-medium leading-relaxed">Monitoreo profesional 24/7 de toda tu red por nuestro equipo especializado. Nosotros vigilamos y bloqueamos la respuesta a cualquier incidente, amenazas para que tú puedas enfocarte en tu negocio.</motion.p>
                        </div>

                        <div className="flex flex-col sm:flex-row w-full gap-[15px]">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white/4 backdrop-blur-sm border border-white/20 rounded-lg p-[10px] flex-1 w-[330px] flex items-center gap-[9px]">
                                <div className="p-[12px] border border-white w-[45px] rounded-md flex">
                                    <Iconoescudocheck/>
                                </div>
                                <span className="text-white text-[0.8rem] "><strong>Seguridad</strong> para Comercio Electrónico Protección de pagos y datos de clientes (cumpliendo Ley 29733).</span>
                            </motion.div>
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white/4 backdrop-blur-sm border border-white/20 rounded-lg p-[10px] flex-1 w-[330px] flex items-center gap-[9px]">
                                <div className="p-[12px] border border-white w-[45px] rounded-md flex justify-center items-center">
                                    <Iconoaudifono/>
                                </div>
                                <span className="text-white text-[0.8rem]"><strong>Monitoreo</strong> profesional 24/7.</span>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Cámaras IP con IA Edge */}
            <section className=" min-h-full relative py-[80px] px-[20px] md:px-[80px] overflow-hidden flex">
                <div className="relative z-10 flex flex-col items-center  md:flex-row  gap-[40px] max-w-[1100px] mx-auto">
                    <div className="w-full md:w-[45%] flex justify-center">
                        <motion.img initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.1, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} src="/servicios/proteccion-integral/imagensection3.png" alt="Cámaras IP con IA Edge" className="w-full max-w-[600px] rounded-xl"/>
                    </div>
                    <div className="w-full md:w-[55%] flex flex-col gap-[43px] justify-center items-center">
                        <div className="flex flex-col items-center">
                            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center text-[#00103E] font-semibold  border-b-4 border-[#A73918] text-[1.5rem] md:text-[2rem] w-fit">Cámaras IP con IA Edge</motion.h2>
                        </div>
                        <div className="w-[95%] flex flex-col gap-[25px]">
                            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[#00103E] text-[0.95rem] md:text-[1.1rem] font-medium">Videovigilancia inteligente con detección remota, personas y vehículos.</motion.p>
                                
                            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[#00103E] text-[0.95rem] md:text-[1.1rem] font-medium">Envía alertas inmediatas a tu celular y permite grabación local o en la nube.</motion.p>
                        </div>
                        <div className=" flex sm:grid sm:grid-cols-3 gap-[20px]">
                            <div className="border-[#1D4E89]/20 border-r-2">
                                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.5, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col gap-[10px] justify-center items-center sm:justify-start sm:items-start">
                                    <div className="w-[54px] h-[54px]">
                                        <IconoPersonita/>
                                    </div>
                                    <span className="w-full sm:w-[50%]">
                                        <strong className="font-medium">Detección Inteligente</strong>
                                    </span>
                                </motion.div>
                            </div>
                            <div className="border-[#1D4E89]/20 border-r-2">
                                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col gap-[10px] justify-center items-center sm:justify-start sm:items-start">
                                    <div className="w-[54px] h-[54px]">
                                        <IconoRelojalerta/>
                                    </div>
                                    <span className="w-full sm:w-[50%]">
                                        <strong className="font-medium">Alertas en tiempo real</strong>
                                    </span>
                                </motion.div>
                            </div>
                            <div>
                                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.7, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex flex-col gap-[10px] justify-center items-center sm:justify-start sm:items-start">
                                    <div className="w-[54px] h-[54px]">
                                        <IconoCloud className="text-[#1E4F91]"/>
                                    </div>
                                    <span className="w-full sm:w-[60%]">
                                        <strong className="font-medium">Grabación en nube o local</strong>
                                    </span>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Enfoque especial */}
            <section className=" min-h-full py-[80px] px-[20px] md:px-[80px] relative flex">
                <BgGracient/>
                <div className="flex flex-col md:flex-row items-center gap-[40px] max-w-[1100px] mx-auto">
                    <div className="w-full md:w-[45%] flex justify-center">
                        <motion.img initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.1, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} src="/servicios/proteccion-integral/imagensection4.png" alt="Enfoque especial" className="w-full max-w-[600px]"/>
                    </div>
                    <div className="w-full md:w-[55%] flex flex-col gap-[25px] justify-center items-center">
                        <div className="w-full flex flex-col items-center justify-center">
                            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center w-fit text-white font-semibold  border-b-4 border-[#A73918] text-[1.5rem] md:text-[2rem]">Enfoque especial</motion.h2>
                        </div>
                        <div className="w-[90%] flex flex-col gap-[25px]">
                            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white text-[0.95rem] md:text-[1.1rem] leading-relaxed font-medium">Prevención de ransomware y cumplimiento de la Ley de Protección de Datos Personales (Ley N° 29733).</motion.p>

                            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white text-[0.95rem] md:text-[1.1rem] leading-relaxed font-light">Ayudándote a evitar multas mientras proteges la información de tus clientes.</motion.p>
                        </div>
                         <div className="flex flex-col sm:flex-row w-full gap-[15px]">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.5, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white/4 backdrop-blur-sm border border-white/20 rounded-lg p-[10px] flex-1 w-[330px] flex items-center gap-[9px]">
                                <div className="p-[12px] border border-white w-[45px] rounded-md flex">
                                    <IconoEscudopersona/>
                                </div>
                                <span className="text-white text-[0.8rem] ">Cumplimiento normativo</span>
                            </motion.div>
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white/4 backdrop-blur-sm border border-white/20 rounded-lg p-[10px] flex-1 w-[330px] flex items-center gap-[9px]">
                                <div className="p-[12px] border border-white w-[45px] rounded-md flex justify-center items-center">
                                    <IconoCandado/>
                                </div>
                                <span className="text-white text-[0.8rem]">Proteccion de datos confindeciales</span>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
            {/* CTA */}
            <section className="min-h-[55vh] relative">
                <div className="absolute inset-0">
                    <Bgcta/>
                </div>
                <div className="absolute h-full w-full flex flex-col items-center justify-center gap-[10px]">
                    <motion.h4 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white font-bold text-[40px] text-center">{cta.titulo}</motion.h4>
                    <Link href="/soluciones/ciberseguridad-y-seguridad-fisica" className="text-white text-[32px] font-bold py-[20px] bg-white/5 border-1 border-white rounded-lg w-[90%] md:w-[70%] text-center backdrop-blur-sm shadow-[22px_22px_0_rgba(0,0,0,0.25)]">{cta.solicitar}</Link>
                </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
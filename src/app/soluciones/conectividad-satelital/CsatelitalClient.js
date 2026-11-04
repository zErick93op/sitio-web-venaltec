'use client'
import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import Link from "next/link";
import DotField from "@/components/DotField";
import { motion } from "framer-motion";


const cta = {
    titulo: "¿Quieres esta Solución para tu negocio?",
    solicitar: "Solicitar Diagnóstico Gratuito en Campo"
}

const modalidades = [
  {
    titulo: "Residential",
    imagen: "/servicios/conectividad-satelital.webp",
    alt: "Conectividad satelital residencial",
    descripcion: "Ideal para microempresas y comercios rurales."
  },
  {
    titulo: "Business",
    imagen: "/servicios/conectividad-satelital.webp",
    alt: "Conectividad satelital business",
    descripcion: "Mayor prioridad de descarga y soporte técnico premium para operaciones críticas."
  },
  {
    titulo: "Roam",
    imagen: "/servicios/conectividad-satelital.webp",
    alt: "Conectividad satelital roam",
    descripcion: "Perfecta para turismo rural, transporte y operaciones móviles."
  }
]

const comparativa = [
  { caracteristica: "Cobertura", solucion: "Nacional (incluye zonas urbanas y rurales)", tradicional: "Solo zonas urbanas y cercanas" },
  { caracteristica: "Velocidad", solucion: "50-200 Mbps", tradicional: "Variable y con caídas frecuentes" },
  { caracteristica: "Instalación", solucion: "En 1-2 días", tradicional: "Meses de espera por fibra" },
  { caracteristica: "Confiabilidad", solucion: "Funciona con lluvia, nieve y clima extremo", tradicional: "Sensible a condiciones climáticas" },
]

const beneficios = [
  { numero: "//01", texto: "Acceso a WhatsApp Business, correos digitales y plataformas sin interrupciones." },
  { numero: "//02", texto: "Compatible con paneles solares y sin depender de la red eléctrica." },
  { numero: "//03", texto: "Soporte técnico local en 8 regiones del Perú." },
  { numero: "//04", texto: "Instalación profesional con capacitación incluida." },
]

const casos = [
  { numero: "01", titulo: "Agroindustria rural (monitoreo de cultivos)" },
  { numero: "02", titulo: "Hoteles boutique y turismo rural" },
  { numero: "03", titulo: "Talleres médicos y comercios en zonas alejadas" },
  { numero: "04", titulo: "Clínicas y centros educativos privados" },
]

export default function Conectividadsatelital() {
    return (
        <>
        <Navbar/>
        <main>
            <section className="min-h-screen relative">
                <HeroSolutions/>
                <div className="flex flex-row flex-wrap absolute w-full h-full p-[20px] md:p-[50px]">
                    <div className="flex flex-col gap-[30px] md:gap-[50px] w-full md:w-[100%] text-right">
                        <div className="w-full flex justify-end">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[60%] py-[10px] bg-white/10 text-center border-1 border-white/10 rounded-sm">
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Conectividad Satelital</h1>
                            </motion.div>
                        </div>
                        <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[1.25rem] md:text-[35px] text-center sm:text-right font-bold text-white">Internet de alta velocidad donde no llega la fibra óptica.</motion.span>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[50%] text-[1rem] md:text-[20px] font-light text-white">Conectamos tu negocio al mundo sin importar lo remoto que esté. <strong>Conectividad Satelital</strong> permite a las MiPymes de la sierra y zonas rurales tener internet estable, rápido y confiable.</motion.span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modalidades */}
            <section className="py-[80px] px-[20px] md:px-[80px] relative">
                <div className="absolute inset-0 z-0">
                    <DotField dotRadius={1.5}
                    dotSpacing={20}
                    bulgeStrength={67}
                    glowRadius={160}
                    sparkle={false}
                    waveAmplitude={0}
                    cursorRadius={500} 
                    cursorForce={0.1}
                    bulgeOnly
                    gradientFrom="#4b5563"
                    gradientTo="#4b5563"
                    glowColor="transparent"/>
                </div>
                <div className="relative">
                    <div>
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center mb-[50px]">
                            <div className="flex flex-col items-center">
                                <p className="text-[#1E4F91] w-[110px] font-light text-[14px] tracking-widest uppercase mb-[10px] border-[#A73918] border-b-1">Modalidades</p>
                            </div> 

                            <h2 className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[2.5rem]">Conectividad Satelital para cada operación</h2>
                            <p className="text-[#1E4F91] text-[1rem] md:text-[1.1rem] mt-[15px] max-w-[700px] mx-auto font-semibold">Grupo Venaltec es socio autorizado e instalador certificado de Conectividad Satelital en Perú. Ofrecemos las modalidades de servicio <span className="text-[#A73918]">Residencial, Business y Roam</span> adaptadas a las necesidades reales de tu empresa.</p>
                        </motion.div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
                            {modalidades.map((modalidad, i) => (
                                <motion.article key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 + i * 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-[#E2E8F0] flex flex-col">
                                    <div className="h-[200px] overflow-hidden">
                                        <img src={modalidad.imagen} alt={modalidad.alt} className="w-full h-full object-cover"/>
                                    </div>
                                    <div className="p-[25px] text-center">
                                        <h3 className="text-[#1E4F91] font-bold text-[1.25rem] mb-[10px]">{modalidad.titulo}</h3>
                                        <p className="text-[#444650] text-[0.95rem]">{modalidad.descripcion}</p>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparativa */}
            <section className="py-[60px] px-[20px] md:px-[80px] bg-[#F8FAFC]">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center mb-[40px]">
                    <div className="flex flex-col items-center">
                        <p className="text-[#1E4F91] w-[110px] font-light text-[14px] tracking-widest uppercase mb-[10px] border-[#A73918] border-b-1">Comparativa</p>
                    </div> 
                    <h2 className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[2.5rem]">Conectividad Satelital vs. Redes Terrestres</h2>
                </motion.div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="max-w-[900px] mx-auto overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b-2 border-[#E2E8F0]">
                                <th className="text-center py-[15px] px-[20px] text-[#1E4F91] font-bold text-[1rem]">Característica</th>
                                <th className="text-center py-[15px] px-[20px] text-[#1E4F91] font-bold text-[1rem]">Conectividad Satelital</th>
                                <th className="text-center py-[15px] px-[20px] text-[#444650] font-bold text-[1rem]">Redes Terrestres</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparativa.map((fila, i) => (
                                <tr key={i} className="border-b border-[#E2E8F0] text-center">
                                    <td className="py-[15px] px-[20px] text-[#1A1C1C] font-medium">{fila.caracteristica}</td>
                                    <td className="py-[15px] px-[20px] text-[#1E4F91] font-semibold">{fila.solucion}</td>
                                    <td className="py-[15px] px-[20px] text-[#444650]">{fila.tradicional}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            </section>

            {/* Beneficios clave */}
            <section className="py-[80px] px-[20px] md:px-[80px] bg-[#F9F9F8]">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center mb-[50px]">
                    <div className="flex flex-col items-center">
                        <p className="text-[#1E4F91] w-[140px] font-light text-[14px] tracking-widest uppercase mb-[10px] border-[#A73918] border-b-1">Beneficos Clave</p>
                    </div>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {beneficios.map((beneficio, i) => (
                        <motion.article key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white border border-[#E2E8F0] p-[30px] flex flex-col gap-[15px] hover:shadow-lg transition-shadow">
                            <span className="text-[#1E4F91] font-bold text-[2rem]">{beneficio.numero}</span>
                            <p className="text-[#1E4F91] text-[0.95rem] leading-relaxed font-medium">{beneficio.texto}</p>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* Casos de Uso */}
            <section className="py-[60px] px-[20px] md:px-[80px] bg-[#F9F9F8]">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center mb-[40px]">
                    <div className="flex flex-col items-center">
                        <p className="text-[#1E4F91] w-[110px] font-light text-[14px] tracking-widest uppercase mb-[10px] border-[#A73918] border-b-1">Casos de Uso</p>
                    </div>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[25px]">
                    {casos.map((caso, i) => (
                        <motion.article key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-[#C3C6D2] rounded-xl p-[25px] flex items-center gap-[15px] hover:shadow-lg transition-shadow">
                            <span className="text-[#A73918] font-bold text-[1.5rem]">{caso.numero}</span>
                            <h3 className="text-[#1E4F91] font-semibold text-[0.95rem]">{caso.titulo}</h3>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="min-h-[55vh] relative">
                <div className="absolute inset-0">
                    <Bgcta/>
                </div>
                <div className="absolute h-full w-full flex flex-col items-center justify-center gap-[10px]">
                    <motion.h4 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-white text-center font-bold text-[40px]">{cta.titulo}</motion.h4>
                    <Link  href="/soluciones/conectividad-satelital" className="text-white text-center text-[32px] font-bold py-[20px] bg-white/5 border-1 border-white rounded-lg  w-[90%] md:w-[70%] backdrop-blur-sm shadow-[22px_22px_0_rgba(0,0,0,0.25)]">{cta.solicitar}</Link>
                </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
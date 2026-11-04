'use client'

import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import GradientWaves from "@/components/GradientWaves";
import Link from "next/link";
import Iconocheck from "../../../../public/iconos/Iconocheck";
import DotField from "../../../components/DotField";
import { motion } from "framer-motion";


const cta = {
    titulo: "¿Quieres energía confiable para tu MiPyme?",
    solicitar: "Cotizar mi Kit Solar Personalizado"
}

const kits = [
  {
    titulo: "Básico 1-5kW",
    imagen: "/servicios/energia-autonoma.webp",
    alt: "Kit solar básico",
    descripcion: "Ideal para microempresas y negocios que inician su camino hacia la independencia energética. Esta solución proporciona energía suficiente para iluminación, computadoras y equipos básicos. Es la opción más económica y ecológica para quienes desean reducir su huella de carbono y empezar a ahorrar en su factura eléctrica. Perfecta para emprendedores, pequeños comercios rurales oemprendimientos familiares."
  },
  {
    titulo: "Intermedio 5-10kW",
    imagen: "/servicios/energia-autonoma.webp",
    alt: "Kit solar intermedio",
    descripcion: "Perfecto para pequeñas empresas, tiendas y oficinas con mayor consumo. Incluye baterías de respaldo y soporte técnico premium. Esta solución permite operar múltiples sistemas simultáneamente sin interrupciones, garantizando la continuidad del negocio incluso en días nublados. Ideal para comercios que requieren estabilidad y ahorro a mediano plazo."
  },
  {
    titulo: "Avanzado 10-25kW",
    imagen: "/servicios/energia-autonoma.webp",
    alt: "Kit solar avanzado",
    descripcion: "Diseñado para medianas empresas, clínicas y hoteles con infraestructura más exigente. Este diseño escalable permite comenzar con una capacidad inicial e ir ampliando según las necesidades del negocio, sin incurrir en costos adicionales de改造. La flexibilidad y escalabilidad lo hacen ideal para negocios en crecimiento."
  },
  {
    titulo: "Kits Personalizado",
    imagen: "/servicios/energia-autonoma.webp",
    alt: "Kit solar personalizado",
    descripcion: "Creamos un sistema solar a la medida de las necesidades específicas de tu negocio. Evaluamos tu consumo, ubicación y presupuesto para diseñar una solución única que maximice el ahorro y la eficiencia. Incluye monitoreo remoto, mantenimiento preventivo y soporte técnico prioritario las 24 horas del día."
  }
]

const incluye = [
  "Paneles solares de alta eficiencia",
  "Inversor híbrido inteligente",
  "Baterías de litio de larga duración",
  "UPS Solar (respaldo inmediato)",
  "Monitoreo remoto vía app",
]

const ventajas = [
  "Ahorro de hasta 70% en tu factura eléctrica",
  "Operación 24/7 incluso en días nublados",
  "Compatible con Conectividad Satelital y equipos sensibles",
  "Cumple con normatividad MINEM",
  "Mantenimiento y soporte único",
]

export default function EnergiaAutonoma() {
    return (
        <>
        <Navbar/>
        <main>
            <section className="min-h-screen relative">
                <HeroSolutions/>
                <div className="flex flex-row flex-wrap absolute w-full h-full p-[20px] md:p-[50px]">
                    <div className="flex flex-col gap-[30px] md:gap-[50px] w-full md:w-[100%] text-right">
                        <div className="w-full flex justify-end">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[90%] py-[10px] bg-white/10 text-center border-1 border-white/10 rounded-sm">
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Energía Autónoma Solar Híbrida</h1>
                            </motion.div>
                        </div>
                        <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[1.25rem] md:text-[35px] text-center sm:text-right font-bold text-white">Ilumina y energiza tu negocio 24/7, incluso sin red eléctrica.</motion.span>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-full md:w-[55%] text-[1rem] md:text-[20px] font-light text-white">Olvídate de los cortes de luz que paralizan tu producción. Nuestros sistemas solares híbridos combinan paneles solares, inversores y baterías para garantizar energía continua y económica.</motion.span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Kits */}
            <section className="py-[80px] px-[20px] md:px-[80px] bg-[#F9F9F8]">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-center mb-[50px] w-[100%] flex flex-col justify-center items-center">
                    <div className="text-center w-auto border-b-4 border-[#A73918]">
                        <h2 className="text-[#1E4F91] font-bold text-[1.5rem] md:text-[2.5rem] ">Nuestros Kits</h2>
                    </div>
                </motion.div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[25px]">
                    {kits.map((kit, i) => (
                        <motion.article key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-[#E2E8F0] flex flex-col">
                            <div className="h-[180px] overflow-hidden">
                                <img src={kit.imagen} alt={kit.alt} className="w-full h-full object-cover"/>
                            </div>
                            <div className="p-[25px]">
                                <h3 className="text-[#1E4F91] font-bold text-[1.1rem] mb-[10px] text-center">{kit.titulo}</h3>
                                <p className="text-[#444650] text-[0.85rem] leading-relaxed text-center">{kit.descripcion}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* Incluye y Ventajas */}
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
                <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[60px] relative">
                    
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}>
                        <div className="w-full flex flex-col items-center">
                            <h3 className="text-[#00103E] md:w-[20%] border-b-4 border-[#A73918] font-bold text-[1.5rem] mb-[25px]">Incluye</h3>
                        </div>
                        <ul className="flex flex-col gap-[15px]">
                            {incluye.map((item, i) => (
                                <motion.li key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 + i * 0.12, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex items-start gap-[12px]">
                                    <Iconocheck className="h-[20px] w-[20px]" />
                                    <span className="text-[#1E4F91] text-[0.95rem]">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}>
                        <div className="w-full flex flex-col items-center">
                            <h3 className="text-[#00103E] md:w-[20%] border-b-4 border-[#A73918] font-bold text-[1.5rem] mb-[25px]">Ventajas</h3>
                        </div>
                        <ul className="flex flex-col gap-[15px]">
                            {ventajas.map((item, i) => (
                                <motion.li key={i} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 + i * 0.12, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="flex items-start gap-[12px]">
                                    <Iconocheck className="h-[20px] w-[20px]" />
                                    <span className="text-[#1E4F91] text-[0.95rem]">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* Fotos/Grid */}
            <section className="relative py-[80px] px-[20px] md:px-[80px] overflow-hidden">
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
                <div className="relative z-10 max-w-[900px] mx-auto flex flex-col gap-[20px]">
                    <div className="flex flex-row gap-[20px]">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[60%] h-[180px] md:h-[220px]  overflow-hidden bg-white/20 backdrop-blur-sm"><img src="/fotos-energiaautonoma/imagenCampoUno.webp" alt="Imagen en campo uno"/></motion.div>
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.35, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[40%] h-[180px] md:h-[220px]  overflow-hidden bg-white/20 backdrop-blur-sm"><img src="/fotos-energiaautonoma/imagenCampoDos.webp" alt="Imagen en campo dos"/></motion.div>
                    </div>
                    <div className="flex flex-row gap-[20px]">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.5, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[40%] h-[180px] md:h-[220px]  overflow-hidden bg-white/20 backdrop-blur-sm"><img src="/fotos-energiaautonoma/imagenCampoTres.webp" alt="Imagen en campo tres"/></motion.div>
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.65, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="w-[60%] h-[180px] md:h-[220px]  overflow-hidden bg-white/20 backdrop-blur-sm"><img src="/fotos-energiaautonoma/imagenCampoCuatro.webp" alt="Imagen en campo cuatro"/></motion.div>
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
                        <Link href="/soluciones/energia-autonoma" className="text-white text-[32px] text-center font-bold py-[20px] bg-white/5 border-1 border-white rounded-lg    backdrop-blur-sm shadow-[22px_22px_0_rgba(0,0,0,0.25)] w-[90%] md:w-[70%]">{cta.solicitar}</Link>
                </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
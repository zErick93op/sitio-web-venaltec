
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowDownIcon } from 'lucide-react'
import { useState } from "react"



export default function Footer() {
    
        //Funcion para subnavbar

        const [isOpen, setIsOpen] = useState(false)

        const toggleMenu = () => {
            setIsOpen((prev) => !prev)
        }

    return(
        <footer className="bg-[#163E73] grid grid-cols-1 md:grid-cols-5 p-[23px] gap-5" id="contactos">

            <div className="flex items-center">
                <motion.img initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ 
                    delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} src="../logos/FooterLogoVenaltec.webp" alt="Logo Venaltec Footer" className="w-full h-auto" />
            </div>

            <div className="flex flex-row justify-center items-center text-center">
                <ul className="flex flex-col gap-[7px]">
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><Link href="/" className="text-[#98A3B2]">Inicio</Link></motion.li>
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><Link href="/soluciones" className="text-[#98A3B2]">Soluciones</Link></motion.li>
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.8, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><a className="text-[#98A3B2]"  href="/sectores">Sectores</a></motion.li>

                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 1.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="cursor-pointer">
                        <button onClick={toggleMenu} type="button" aria-label="Abrir Sub-Menu" className="inline-flex items-center gap-[5px] text-[#98A3B2] cursor-pointer">
                            <span>Recursos</span> <ArrowDownIcon className="text-[#98A3B2] inline w-[15px] h-[15px]" />
                        </button>

                        {isOpen && (
                            <ul className="mt-2 flex flex-col gap-2 pl-3">
                                <li><Link href="/blog" className="block text-[#98A3B2] hover:text-white">Blog</Link></li>
                                <li><Link href="/ebooks" className="block text-[#98A3B2] hover:text-white">Ebooks</Link></li>
                            </ul>
                        )}
                    </motion.li>

                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 1.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><Link href="/nosotros" className="text-[#98A3B2]">Nosotros</Link></motion.li>
                </ul>
            </div>
            <div className="flex flex-row text-center justify-center items-center">
                <ul className="flex flex-col gap-[7px]">
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="font-medium text-[#98A3B2]">Contactos</motion.li>
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><a className="text-[#98A3B2]" href="https://api.whatsapp.com/send/?phone=%2B51961162966&text&type=phone_number&app_absent=0" target="_blank">+51 961 162 966</a></motion.li>
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><a className="text-[#98A3B2]" href="mailto:ventas@venaltec.pe">ventas@venaltec.pe</a></motion.li>
                </ul> 
            </div>
            <div className=" flex flex-row text-center justify-center items-center">
                <ul className="flex flex-col gap-[7px]">
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><Link className="text-[#98A3B2]" href="/politicaprivacidad">Política de Privacidad</Link></motion.li>
                    <motion.li initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.6, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }}><Link className="text-[#98A3B2]" href="/terminoscondiciones">Terminos & Condiciones</Link></motion.li>
                </ul>
            </div>
            <div className="flex flex-col text-center justify-center items-center gap-[15px]">
                
                <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="font-medium text-[#98A3B2]">Síguenos en</motion.span>
                <div className="flex gap-[15px]">
                    <motion.a href="https://www.instagram.com/grupovenaltec/" target="_blank" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} ><img src="/socials/instagram.webp" alt="" height="45px" width="45px"/></motion.a>

                    <motion.a initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} href="https://www.facebook.com/GVenaltec" target="_blank"><img src="/socials/facebook.webp" alt="Icono Facebook" width="45px" height="45px"/></motion.a>

                    <motion.a initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} href="https://x.com/GrupoVenaltec" target="_blank"><img src="/socials/x.webp" alt="Icono de X" width="45px" height="45px"/></motion.a>

                    <motion.a initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} href="https://www.linkedin.com/company/grupovenaltec/" target="_blank"><img src="/socials/linkedin.webp" alt=" Icono de Linkeding" width="45px" height="45px"/></motion.a>
                </div>
            </div>
            <div className=" text-center border-t-1 border-[#E2E8F0]/20 md:col-span-5 md:text-left">
                <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:-50}, visible: { opacity: 1, y: 0} }} className="text-[#98A3B2] block pt-[10px]" >Copyright © 2026 Grupo Venaltec </motion.span>
            </div>
        </footer>
    )
};

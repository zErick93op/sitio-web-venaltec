import { header } from "motion/react-client";

import {Asimovian} from 'next/font/google'

const asimovian = Asimovian({
    subsets: ['latin'],
    weight:['400']
})

export default function Navbar() {
    return(
        <header className="bg-[#163E73] flex justify-around items-center py-[23px]">
            <div>
                <img src="../logos/LogoVenaltec.webp" alt="Logo Venaltec"/>
            </div>
            <nav className="text-[#fff] hidden md:block">
                <ul className="flex gap-[34px]">
                    <li ><a href="#" className={`${asimovian.className} hover:border-b-3 hover:border-[#A73918]  text-2xl sm:text-base md:text-lg` }>Inicio</a></li>
                    <li ><a href="#" className={`${asimovian.className} hover:border-b-3 hover:border-[#A73918]  text-2xl sm:text-base md:text-lg` }>Soluciones</a></li>
                    <li ><a href="#" className={`${asimovian.className} hover:border-b-3 hover:border-[#A73918]  text-2xl sm:text-base md:text-lg` }>Sectores</a></li>
                    <li ><a href="#" className={`${asimovian.className} hover:border-b-3 hover:border-[#A73918]  text-2xl sm:text-base md:text-lg` }>Productos</a></li>
                    <li ><a href="#" className={`${asimovian.className} hover:border-b-3 hover:border-[#A73918]  text-2xl sm:text-base md:text-lg` }>Recursos</a></li>
                    <li ><a href="#" className={`${asimovian.className} hover:border-b-3 hover:border-[#A73918]  text-2xl sm:text-base md:text-lg` }>Nosotros</a></li>
                    <li ><a href="#" className={`${asimovian.className} hover:border-b-3 hover:border-[#A73918]  text-2xl sm:text-base md:text-lg` }>Paquetes Integrados</a></li>
                </ul>   
            </nav>
            <div className="text-[#fff] flex gap-[18px] flex items-center">
                <a href="#" className="font-bold text-sm w-[125px] sm:w-[140px] sm:py-[10px] text-center py-[15px] border-[none] rounded-2xl shadow-md bg-[#1E4F91]">Contactos</a>
                <a href="#" className="font-bold text-sm w-[125px] sm:w-[140px] sm:py-[10px] text-center py-[15px] border-2 border-[#fff] rounded-2xl">Cotiza Ahora</a>
            </div>
        </header>
    )
}
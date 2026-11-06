'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { X } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { ArrowDownIcon } from 'lucide-react'
import Image from 'next/image'

export default function Navbar() {

    //Funcionalidad para que cuando el usuario baje el header tambien y torne transparente con blur

    const lenis = useLenis()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [isSubnav, setIsSubnav] = useState(false)
    const [isSubnavmobile, setIsSubnavmobile] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll)

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const root = document.documentElement
        const body = document.body

        if (isOpen) {
            const previousRootOverflow = root.style.overflow
            const previousBodyOverflow = body.style.overflow

            root.style.overflow = 'hidden'
            body.style.overflow = 'hidden'

            if (lenis) {
                lenis.stop()
            }

            return () => {
                root.style.overflow = previousRootOverflow
                body.style.overflow = previousBodyOverflow

                if (lenis) {
                    lenis.start()
                }
            }
        }

        if (lenis) {
            lenis.start()
        }

        return undefined
    }, [isOpen, lenis])

    const toggleMenu = () => {
        setIsOpen((prev) => !prev)
    }

    const subtoggleMenu = () => {
        setIsSubnav((prev) => !prev)
    }
    
    const subnavmobileMenu = () => {
        setIsSubnavmobile((prev) => !prev)
    }

    const headerClasses = isOpen
        ? 'bg-[#163E73] shadow-2xl border-b border-white/10'
        : isScrolled
            ? 'border-b border-white/10 bg-[#163E73]/75 backdrop-blur-xl rounded-br-[40px] rounded-bl-[40px]'
            : 'bg-[#163E73] shadow-2xl'

    const subNavbarclasses = isOpen
        ? 'bg-[#163E73] shadow-2xl border-b border-white/10 rounded-br-2xl'
        : isScrolled
            ? 'border-b border-white/10 bg-[#163E73]/75 backdrop-blur-xl'
            : 'bg-[#163E73] shadow-2xl'


    return(
        <header className={`sticky top-0 z-50 w-full transition-colors duration-300 ease-out overflow-x-clip ${headerClasses}`}>
            <div className="mx-auto flex max-w-[1500px] items-center justify-around py-[23px]">
                <div className=' w-[50px] h-[50px] md:w-[70px] md:h-[70px]'>
                    <Image src="/logos/LogoVenaltec.webp" alt="Logo Venaltec Footer" width="200" height="200" priority className="object-contain"/>
                </div>
                <nav className="text-[#fff] hidden lg:block">
                    <ul className="flex gap-[34px]">
                        <li ><Link href="/" className="bg-linear-to-r from-[#A73918] to-[#A73918] bg-left-bottom bg-no-repeat bg-[length:0%_3px] transition-[background-size] duration-300 ease-in-out hover:bg-[length:100%_3px] text-2xl sm:text-base md:text-lg">Inicio</Link></li>
                        <li ><Link href="/soluciones" className="bg-linear-to-r from-[#A73918] to-[#A73918] bg-left-bottom bg-no-repeat bg-[length:0%_3px] transition-[background-size] duration-300 ease-in-out hover:bg-[length:100%_3px] text-2xl sm:text-base md:text-lg">Soluciones</Link></li>
                        <li ><Link href="/sectores" className="bg-linear-to-r from-[#A73918] to-[#A73918] bg-left-bottom bg-no-repeat bg-[length:0%_3px] transition-[background-size] duration-300 ease-in-out hover:bg-[length:100%_3px] text-2xl sm:text-base md:text-lg">Sectores</Link></li>

                        

                        <li className="relative">
                            <button
                                onClick={subtoggleMenu}
                                type="button"
                                aria-label="Abrir Sub-Menu"
                                className="inline-flex items-center gap-[5px] bg-linear-to-r from-[#A73918] to-[#A73918] bg-left-bottom bg-no-repeat bg-[length:0%_3px] transition-[background-size] duration-300 ease-in-out hover:bg-[length:100%_3px] text-2xl sm:text-base md:text-lg cursor-pointer"
                            >
                                <span>Recursos</span>
                                <ArrowDownIcon className="text-white w-[15px] h-[15px] inline" />
                            </button>

                            {isSubnav && (
                                <ul className={`absolute left-0 top-15 mt-3 z-50 min-w-[160px] p-5 rounded-br-2xl rounded-bl-2xl ${subNavbarclasses}`}>
                                    <li><Link href="/blog" className="bg-linear-to-r from-[#A73918] to-[#A73918] bg-left-bottom bg-no-repeat bg-[length:0%_3px] transition-[background-size] duration-300 ease-in-out hover:bg-[length:100%_3px] text-2xl sm:text-base md:text-lg">Blog</Link></li>
                                    <li><Link href="/ebooks" className="bg-linear-to-r from-[#A73918] to-[#A73918] bg-left-bottom bg-no-repeat bg-[length:0%_3px] transition-[background-size] duration-300 ease-in-out hover:bg-[length:100%_3px] text-2xl sm:text-base md:text-lg">Ebooks</Link></li>
                                </ul>
                            )}
                        </li>

                        <li ><Link href="/nosotros" className="bg-linear-to-r from-[#A73918] to-[#A73918] bg-left-bottom bg-no-repeat bg-[length:0%_3px] transition-[background-size] duration-300 ease-in-out hover:bg-[length:100%_3px]  text-2xl sm:text-base md:text-lg">Nosotros</Link></li>
                    </ul>   
                </nav>
                <div className="text-[#fff] gap-[18px] flex items-center">
                    <a href="#contactos" className="font-bold text-sm w-[105px] sm:w-[140px] sm:py-[10px] text-center py-[15px] border-[none] rounded-2xl shadow-md bg-[#1E4F91]">Contactos</a>
                    <a  href="#cotizacion" className="font-bold text-sm w-[105px] sm:w-[140px] sm:py-[10px] text-center py-[15px] border-2 border-[#fff] rounded-2xl">Cotiza Ahora</a>
                </div>
                <div className='relative z-50 lg:hidden'>
                    <button onClick={toggleMenu} type="button" aria-label="Abrir menú" className="flex items-center justify-center relative z-50">
                        <Menu className='text-white cursor-pointer'/>
                    </button>

                    <button
                        type="button"
                        aria-label="Cerrar menú"
                        onClick={toggleMenu}
                        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ease-out ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                    />

                    <div className={`fixed top-0 right-0 h-full w-64 bg-[#163E73] shadow-lg transform transition-transform duration-300 ease-out z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'} ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
                        <div className='flex justify-end p-4'>
                            <button onClick={toggleMenu} type="button" aria-label="Cerrar menú" className="relative z-50">
                                <X className='text-white cursor-pointer'/>
                            </button>
                        </div>
                        <nav className="px-5 text-white">
                            <ul className="flex flex-col gap-8 items-center">
                                <li><Link href="/" className="text-2xl hover:bg-white/10 active:bg-white/10 rounded-lg px-5 py-2">Inicio</Link></li>
                                <li ><Link href="/soluciones" className="text-2xl hover:bg-white/10 active:bg-white/10 rounded-lg px-5 py-2">Soluciones</Link></li>
                                <li ><Link href="/sectores" className="text-2xl hover:bg-white/10 rounded-lg active:bg-white/10 px-5 py-2">Sectores</Link></li>

                                <li><Link href="#" className="text-2xl hover:bg-white/10 rounded-lg active:bg-white/10 px-5 py-2"><button onClick={subnavmobileMenu} type="button" aria-label="Abrir Sub-Menu" className="cursor-pointer">Recursos</button> <ArrowDownIcon className="text-white w-[20px] h-[20px] inline"/></Link></li>

                                {isSubnavmobile &&(
                                
                                <ul className='flex flex-col gap-5'>
                                    <li ><Link href="/blog" className="text-2xl hover:bg-white/10 active:bg-white/10 rounded-lg px-5 py-2">Blog</Link></li>
                                    <li ><Link href="/ebooks" className="text-2xl hover:bg-white/10 active:bg-white/10 rounded-lg px-5 py-2">Ebooks</Link></li>
                                </ul>
                                
                                )}
                                <li ><Link href="/nosotros" className="text-2xl hover:bg-white/10 active:bg-white/10 rounded-lg px-5 py-2">Nosotros</Link></li>
                                <li ><Link href="#" className="text-2xl whitespace-nowrap hover:bg-white/10 active:bg-white/10 rounded-lg px-3 py-2">Paquetes Integrados</Link></li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    )
}
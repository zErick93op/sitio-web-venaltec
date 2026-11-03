'use client'

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DotField from "@/components/DotField";
import { Store } from "lucide-react";
import { Tractor } from "lucide-react";
import { RadioTower } from "lucide-react";
import { Droplets } from "lucide-react";
import { HeartPulse } from "lucide-react";
import { Pickaxe } from "lucide-react";
import { Handshake } from "lucide-react";
import { GraduationCap } from "lucide-react";
import { Landmark } from "lucide-react";
import { TentTree } from "lucide-react";
import { Beef } from "lucide-react";
import IconoGrupopersonitas from "../../../public/iconos/IconoGrupopersonitas";
import {  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, } from "@/components/ui/dialog"



export default function SectoresClient(){
    return (
        <>
        <Navbar/>
        <main className="relative">
            <div className="absolute inset-0 z-0">
                <DotField dotRadius={1.5}
                    dotSpacing={24}
                    bulgeStrength={67}
                    glowRadius={160}
                    sparkle={false}
                    waveAmplitude={0}
                    cursorRadius={500}
                    cursorForce={0.1}
                    bulgeOnly
                    gradientFrom="#111827"
                    gradientTo="#4b5563"
                    glowColor="transparent"/>
            </div>

            <div className="relative">
                <section className=" w-full flex flex-col justify-center items-center min-h-auto">
                    <div className="w-full max-w-[1200px] px-[40px] py-12 md:py-[80px] flex flex-col gap-10">
                        <div className="w-full flex flex-col items-center">
                            <h1 className="text-[#1E4F91] font-bold text-[40px]">Sectores Comerciales</h1>
                            <span className="text-[#1E4F91] font-medium text-[20px]">Soluciones B2B para industrias, empresas y organizaciones</span>
                        </div>
                        <div className="grid grid-cols-5 grid-rows-4 gap-[10px]">

                            <Dialog>
                                <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                    <Store className="w-[51px] h-[51px]"/>
                                    <h3>MiPymes rurales y pequeños negocios comerciales</h3> 
                                </DialogTrigger>
                                <DialogContent className="bg-white/80 text-center">
                                    <DialogHeader>
                                        <DialogTitle className="text-[#163E73] font-bold text-2xl">MiPymes rurales y pequeños negocios comerciales</DialogTitle>
                                        <DialogDescription className="text-[#1A1C1C] font-medium">
                                            Para bodegas, talleres, comercios, almacenes, distribuidores y negocios familiares que necesitan internet, redes, protección de computadoras y cuentas, copias de seguridad y herramientas digitales para organizar ventas e inventarios. 
                                        </DialogDescription>
                                    </DialogHeader>
                                </DialogContent>
                            </Dialog>
                            
                            <Dialog>
                                <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                    <Tractor className="w-[51px] h-[51px]"/>
                                    <h3>Agroindustria rural y pequeños negocios agroindustriales</h3>
                                </DialogTrigger>
                                <DialogContent className="bg-white/80 text-center">
                                    <DialogHeader>
                                        <DialogTitle className="text-[#163E73] font-bold text-2xl">Agroindustria rural y pequeños negocios agroindustriales</DialogTitle>
                                        <DialogDescription className="text-[#1A1C1C] font-medium">
                                            Para pequeñas plantas de transformación, centros de acopio y negocios que procesan leche, granos, café, cacao, frutas, tubérculos y otros productos. Evaluamos conectividad, redes, protección y respaldo de información y herramientas digitales para apoyar pedidos, inventarios y operaciones. 
                                        </DialogDescription>
                                    </DialogHeader>
                                </DialogContent>
                            </Dialog>

                            <div>
                            </div>

                            <Dialog>
                                <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                    <RadioTower className="w-[51px] h-[51px]"/>
                                    <h3>Empresas con operaciones remotas y contratistas</h3>
                                </DialogTrigger>
                                <DialogContent className="bg-white/80 text-center" >
                                    <DialogHeader>
                                        <DialogTitle className="text-[#163E73] font-bold text-2xl">Empresas con operaciones remotas y contratistas</DialogTitle>
                                        <DialogDescription className="text-[#1A1C1C] font-medium">
                                            Para empresas logísticas, contratistas, proveedores industriales y organizaciones con almacenes o sedes alejadas. Evaluamos conectividad entre ubicaciones, redes, ciberseguridad, respaldo e infraestructura TIC para apoyar la coordinación y reducir riesgos de interrupción. 
                                        </DialogDescription>
                                    </DialogHeader>
                                </DialogContent>
                            </Dialog>

                            <Dialog> 
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <Droplets className="w-[51px] h-[51px]"/>
                                <h3>Agua y saneamiento rural</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Agua y saneamiento rural</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para JASS y organizaciones rurales de agua y saneamiento que necesitan evaluar conectividad de oficina, seguridad de cuentas, respaldo de registros y redes o energía para equipos tecnológicos seleccionados.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                            <Dialog>
                                <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                    <HeartPulse className="w-[51px] h-[51px]"/>
                                    <h3>Salud rural y servicios comunitarios</h3>
                                </DialogTrigger>
                                <DialogContent className="bg-white/80 text-center">
                                    <DialogHeader>
                                        <DialogTitle className="text-[#163E73] font-bold text-2xl">Salud rural y servicios comunitarios</DialogTitle>
                                        <DialogDescription className="text-[#1A1C1C] font-medium">
                                            Para centros de atención y prestadores de salud comunitaria que necesitan evaluar conectividad, protección de equipos y cuentas, respaldo e infraestructura tecnológica. Cada proyecto debe considerar medidas adecuadas para proteger información sensible.
                                        </DialogDescription>
                                    </DialogHeader>
                                </DialogContent>
                            </Dialog>

                            <div>
                            </div>
                            
                            <div>
                                <img src="/logos/LogoVenaltec.webp" alt="Logo de Grupo Venaltec" width="242px" height="242px" />
                            </div>
                            <div>
                                
                            </div>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <Pickaxe className="w-[51px] h-[51px]"/>
                                <h3>Minería artesanal y pequeña minería</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Minería artesanal y pequeña minería</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para operadores, contratistas y proveedores con campamentos o instalaciones remotas. Evaluamos conectividad, redes, protección de equipos, respaldo documental e infraestructura, considerando las condiciones del sitio y requisitos aplicables.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <GraduationCap className="w-[51px] h-[51px] text-[#163E73]"/>
                                <h3>Educación rural y centros de formación</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Educación rural y centros de formación</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para instituciones educativas, centros técnicos y organizaciones de capacitación rurales que requieren evaluar conectividad, Wi-Fi, protección de dispositivos y cuentas, respaldo de documentos e infraestructura tecnológica según sus recursos y prioridades.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>


                            <div className="col-span-3 text-center">
                                <h2 className="text-[#1E4F91] text-[40px] font-bold">Grupo Venaltec</h2>
                            </div>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <Handshake className="w-[51px] h-[51px]"/>
                                <h3>Cooperativas agrarias y agrícolas</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Cooperativas agrarias y agrícolas</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para cooperativas y asociaciones que compran insumos, acopian, procesan o comercializan cosechas. Podemos evaluar la conexión entre oficinas y centros de acopio, la protección de registros de socios y documentos, y herramientas digitales para coordinar compras y ventas.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center">
                                <IconoGrupopersonitas className="w-[51px] h-[51px] text-[#163E73]"/>
                                <h3>Productores, asociaciones y comunidades productivas</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Productores, asociaciones y comunidades productivas</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para productores, asociaciones y grupos rurales que buscan comunicarse mejor, organizar información, acercarse a compradores y mantener copias de respaldo de documentos sin añadir complejidad innecesaria.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <Landmark className="w-[51px] h-[51px]"/>
                                <h3>Gobiernos locales y entidades públicas rurales</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center" >
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Gobiernos locales y entidades públicas rurales</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para municipalidades y entidades públicas rurales que necesitan evaluar o mejorar conectividad, redes, cableado, servidores, respaldo, ciberseguridad y digitalización, de acuerdo con sus requerimientos y procedimientos de contratación.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <TentTree className="w-[51px] h-[51px]"/>
                                <h3>Turismo rural, vivencial y de naturaleza</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Turismo rural, vivencial y de naturaleza</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para hospedajes, albergues, operadores, restaurantes y asociaciones turísticas que desean evaluar conectividad y Wi-Fi, proteger cuentas, respaldar información y mejorar la comunicación con visitantes mediante herramientas digitales.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <IconoGrupopersonitas className="w-[51px] h-[51px] text-[#163E73]"/>
                                <h3>Empresas comunales y organizaciones productivas comunales</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Empresas comunales y organizaciones productivas comunales</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para empresas comunales y organizaciones económicas de comunidades campesinas y nativas que necesitan mejorar sus comunicaciones, proteger equipos y cuentas, respaldar actas y contratos y organizar inventarios, servicios y ventas.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                            <Dialog>
                            <DialogTrigger className="text-center font-bold text-[#163E73] flex flex-col items-center cursor-pointer">
                                <Beef className="w-[51px] h-[51px]"/>
                                <h3>Cooperativas ganaderas y organizaciones pecuarias</h3>
                            </DialogTrigger>
                            <DialogContent className="bg-white/80 text-center">
                                <DialogHeader>
                                    <DialogTitle className="text-[#163E73] font-bold text-2xl">Cooperativas ganaderas y organizaciones pecuarias</DialogTitle>
                                    <DialogDescription className="text-[#1A1C1C] font-medium">
                                        Para cooperativas lecheras, asociaciones de criadores y productores pecuarios que necesitan comunicarse entre localidades, organizar registros y proteger información sobre socios, entregas y operaciones.
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                            </Dialog>

                        </div>
                    </div>
                </section>
            </div>
        </main>
        <Footer/>
        </>
    );
}
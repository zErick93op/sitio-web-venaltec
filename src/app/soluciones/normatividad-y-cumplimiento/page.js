import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import Link from "next/link";

const cta = {
    titulo: "Guía de Cumplimiento Ley  29733 + Solicita OPD Tercerizado.",
    solicitar:"Descarga gratis"
}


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
                            <div className="w-full md:w-[100%] py-[10px] bg-white/10 text-center border-1 border-white/10 rounded-sm">
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Cumplimiento Normativo Simplificado</h1>
                            </div>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <span className="text-[1.25rem] w-[65%] md:text-[35px] text-center sm:text-center font-bold text-white">Te ayudamos a cumplir con todas las obligaciones legales de forma sencilla y sin contratar personal extra.</span>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <span className="w-full md:w-[40%] text-[1rem] md:text-[20px] font-light text-white p-[10px] bg-white/10 backdrop-blur-sm">Ley N° 29733 de Protección de Datos Personales.</span>
                        </div>
                    </div>
                </div>
            </section>
            <section className="min-h-[55vh] relative">
                <div className="absolute inset-0">
                    <Bgcta/>
                </div>
                <div className="absolute h-full w-full flex flex-col items-center justify-center gap-[10px]">
                    <h4 className="text-white font-bold text-[40px]">{cta.titulo}</h4>
                    <Link href="/soluciones/conectividad-satelital" className="text-white text-[32px] font-bold py-[18px] bg-white/5  border-1 border-white rounded-lg py-[20px] px-[200px] backdrop-blur-sm shadow-[22px_22px_0_rgba(0,0,0,0.25)]">{cta.solicitar}</Link>
                </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
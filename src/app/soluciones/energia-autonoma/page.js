import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"
import Link from "next/link";

const cta = {
    titulo: "¿Quieres energía confiable para tu MiPyme?",
    solicitar: "Cotizar mi Kit Solar Personalizado"
}


export default function Energiaautonoma() {
    return (
        <>
        <Navbar/>
        <main>
            <section className="min-h-screen relative">
                <HeroSolutions/>
                <div className="flex flex-row flex-wrap absolute w-full h-full p-[20px] md:p-[50px]">
                    <div className="flex flex-col gap-[30px] md:gap-[50px] w-full md:w-[100%] text-right">
                        <div className="w-full flex justify-end">
                            <div className="w-full md:w-[90%] py-[10px] bg-white/10 text-center border-1 border-white/10 rounded-sm">
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Energía Autónoma Solar Híbrida</h1>
                            </div>
                        </div>
                        <span className="text-[1.25rem] md:text-[35px] text-center sm:text-right font-bold text-white">Ilumina y energiza tu negocio 24/7, incluso sin red eléctrica.</span>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <span className="w-full md:w-[55%] text-[1rem] md:text-[20px] font-light text-white">Olvídate de los cortes de luz que paralizan tu producción. Nuestros sistemas solares híbridos combinan paneles solares, inversores y baterías para garantizar energía continua y económica.</span>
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
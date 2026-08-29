import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"


export default function Conectividadsatelital() {
    return (
        <>
        <Navbar/>
        <main>
            <section className="min-h-screen relative">
                <HeroSolutions/>
                <div className="flex flex-row flex-wrap absolute w-full h-full p-[20px] md:p-[50px]">
                    <div className="flex flex-col gap-[30px] md:gap-[50px] w-full md:w-[70%] order-1 text-right">
                        <div className="w-full flex justify-end">
                            <div className="w-full md:w-[80%] py-[10px] bg-white/10 text-center border-1 border-white/10 rounded-sm">
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Conectividad Satelital</h1>
                            </div>
                        </div>
                        <span className="text-[1.25rem] md:text-[35px] text-center sm:text-right font-bold text-white">Internet de alta velocidad donde no llega la fibra óptica.</span>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <span className="w-full md:w-[70%] text-[1rem] md:text-[20px] font-light text-white">Conectamos tu negocio al mundo sin importar lo remoto que esté. <strong>Conectividad Satelital</strong> permite a las MiPymes de la sierra y zonas rurales tener internet estable, rápido y confiable.</span>
                        </div>
                    </div>
                    <div className="w-full md:w-[30%]">

                    </div>
                </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
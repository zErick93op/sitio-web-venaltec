import Navbar from "../../../components/Navbar"
import Footer from "../../../components/Footer";
import HeroSolutions from "../../../components/HeroSolutions"
import Bgcta from "../../../components/Bgcta"

const cta = {
    

}


export default function Tranformaciondigital() {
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
                                <h1 className="text-[2rem] sm:text-[3rem] md:text-[70px] font-bold text-white">Transformación Digital para MiPymes</h1>
                            </div>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <span className="text-[1.25rem] w-[70%] md:text-[35px] text-center sm:text-right font-bold text-white">Te acompañamos en tu proceso de modernización sin complicaciones. </span>
                        </div>
                        <div className="w-[100%] flex flex-row justify-end text-center">
                            <span className="w-full md:w-[70%] text-[1rem] md:text-[20px] font-light text-white"></span>
                        </div>
                    </div>
                </div>
            </section>
            <section className="min-h-[55vh] relative">
                <div className="absolute inset-0">
                    <Bgcta/>
                </div>
                <div>
                    <h4></h4>
                    <span></span>
                </div>
            </section>
        </main>
        <Footer/>
        </>
    );
};
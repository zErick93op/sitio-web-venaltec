
import Image from "next/image";
import IconoFlecha from "../../public/iconos/IconoFlecha";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Cardservicio({titulo, imagen, descripcion, href, textoalt, textoboton, titulopequeño}) {

    return(
        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="bg-white border-1 border-[#E2E8F0] rounded-[30px] px-[23px] py-[20px] flex flex-col gap-[30px] items-center relative w-full sm:w-[463px] sm:h-auto">
            <h3 className=" text-[#1A1C1C] text-[1.5rem] sm:text-[2rem] text-center font-bold">{titulo}<span className="text-[1rem] pl-[2px] font-bold">{titulopequeño}</span></h3>

            <div className="relative w-full h-[204px] overflow-hidden rounded-[30px]">
                <Image className=" object-cover rounded-[30px]" src={imagen} alt={textoalt} sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" fill loading="eager"/>
            </div>

            <p className="text-[#444650] pb-[15px] text-center">{descripcion}</p>
            <div className="absolute -bottom-10 left50 ">
                <Link className="inline-flex items-center gap-2 bg-[#1E4F91] px-[17px] md:px-[32px] py-[17px] text-white rounded-[10px]" href={href}>
                    <span>{textoboton}</span>
                    <IconoFlecha/>
                </Link>
            </div>
        </motion.article>
    );
}

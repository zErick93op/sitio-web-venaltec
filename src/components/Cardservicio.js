
import Image from "next/image";

export default function Cardservicio({titulo, imagen, descripcion, href, textoalt, textoboton}) {

    return(
        <article className="bg-white border-1 border-[#E2E8F0] rounded-[30px] px-[23px] py-[20] flex flex-col gap-[30px] items-center">
            <h3 className=" text-[#1A1C1C] text-[2rem] font-bold">{titulo}</h3>

            <Image className="w-full h-auto rounded-[30px]" src={imagen} alt={textoalt} width={640} height={427}/>

            <p className="text-[#444650]">{descripcion}</p>
            <div>
                <a className=" bg-[#1E4F91] px-[17px] md:px-[32px] py-[17px] text-white rounded-[10px]" href={href}>{textoboton}</a>
            </div>
        </article>
    );
}

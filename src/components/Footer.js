

export default function Footer() {
    return(
        <footer className="bg-[#163E73] grid grid-cols-1 md:grid-cols-5 p-[23px] gap-5 ">

            <div className="flex items-center">
                <img src="../logos/FooterLogoVenaltec.webp" alt="Logo Venaltec Footer" />
            </div>

            <div className="flex flex-row justify-center items-center text-center">
                <ul className="flex flex-col gap-[7px]">
                    <li><a className="text-[#98A3B2]"  href="">Inicio</a></li>
                    <li><a className="text-[#98A3B2]"  href="">Soluciones</a></li>
                    <li><a className="text-[#98A3B2]"  href="">Sectores</a></li>
                    <li><a className="text-[#98A3B2]"  href="">Productos</a></li>
                    <li><a className="text-[#98A3B2]"  href="">Recursos</a></li>
                    <li><a className="text-[#98A3B2]"  href="">Nosotros</a></li>
                    <li><a className="text-[#98A3B2]"  href="">Paquetes Integrados</a></li>
                </ul>
            </div>
            <div className="flex flex-row text-center justify-center items-center">
                <ul className="flex flex-col gap-[7px]">
                    <li><a className="text-[#98A3B2]" href="">Telefono</a></li>
                    <li><a className="text-[#98A3B2]" href="">Email</a></li>
                    <li><a className="text-[#98A3B2]" href="">Direccion</a></li>
                </ul> 
            </div>
            <div className=" flex flex-row text-center justify-center items-center">
                <ul className="flex flex-col gap-[7px]">
                    <li><a className="text-[#98A3B2]" href="">Política de Privacidad</a></li>
                    <li><a className="text-[#98A3B2]" href="">Terminos & Condiciones</a></li>
                </ul>
            </div>
            <div className="flex flex-row text-center justify-center items-center">
                <span className="text-[#98A3B2]">Redes Sociales</span>
            </div>
            <div className=" text-center border-t-1 border-[#E2E8F0]/20 md:col-span-5 md:text-left">
                <span className="text-[#98A3B2] block pt-[10px]" >Copyright © 2026 Grupo Venaltec </span>
            </div>
        </footer>
    )
};

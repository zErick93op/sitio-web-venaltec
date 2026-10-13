import SolucionesClient from "./solucionesClient"

export const metadata = {
    title:"Soluciones",
    description:"Soluciones tecnológicas para empresas en Perú: conectividad satelital, ciberseguridad, continuidad de negocios, energía solar y transformación digital para proteger datos y garantizar operaciones confiables",
    keywords:["conectividad satelital para empresas","soluciones tecnológicas para empresas en peru","internet satelital peru","ciberseguridad para empresas peru","continuidad de negocios peru","energía solar para empresas peru","transformación digital peru","servicios IT para empresas peru","infraestructura tecnológica para empresas","soluciones integrales para negocios peru","internet para pymes peru","starlink peru","seguridad informática peru","soluciones digitales para empresas","conectividad empresarial peru"],
}

export default function page(){
    return(
        <>
        <SolucionesClient/>
        </>
    )
}
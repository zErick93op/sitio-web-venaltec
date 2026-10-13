import { title } from "node:process";
import Conectividadsatelital from "./CsatelitalClient";

export const metadata = {
    title:"Conectividad Satelital",
    description:"Conectividad satelital para empresas en Perú: internet confiable para zonas rurales, oficinas remotas y operaciones críticas, con soluciones de Starlink, cobertura amplia y soporte especializado para crecer sin interrupciones.",
    keywords:["conectividad satelital peru","internet satelital para empresas","starlink peru","internet para zonas rurales peru", "internet para empresas peru","conectividad satelital para empresas","soluciones satelitales peru","internet para sectores remotos"]
}

export default function page(){
    return(
        <>
        <Conectividadsatelital/>
        </>
    )
}
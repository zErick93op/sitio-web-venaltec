import NosotrosClient from "./nosotrosClient";

export const metadata = {
    title:"Nosotros",
    descripcion:"Grupo Venaltec es una empresa peruana especializada en conectividad, ciberseguridad, energía solar y transformación digital para empresas y organizaciones. Impulsamos crecimiento con soluciones seguras, sostenibles y adaptadas a las necesidades reales de cada negocio",
    keywords:["empresa de tecnología peru","grupo venaltec","conectividad empresarial peru","ciberseguridad peru","energía solar peru","transformación digital peru","soluciones tecnológicas para empresas","servicios IT para empresas peru"]
}


export default function page(){
    return(
        <>
        <NosotrosClient/>
        </>
    )
}
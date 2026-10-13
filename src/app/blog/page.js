import Blog from "./blogClient";

export const metadata = {
    title:"Blog",
    description:"Blog de Grupo Venaltec: noticias, tendencias y consejos sobre conectividad, ciberseguridad, energía solar y transformación digital para empresas en Perú y Latinoamérica.",
    keywords:["blog de tecnologia peru","blog de ciberseguridad peru","noticias tecnologia peru","tendencias digitales peru","conectividad satelital peru","blog empresarial peru","Ciberseguridad","Starlink Rural","Energía Solar","Normatividad","Transformación Digital"]
}

export default function page(){
    return(
        <>
        <Blog/>
        </>
    )
}
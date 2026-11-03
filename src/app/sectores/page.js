import SectoresClient from "./sectoresClient";

export const metadata = {
    title: 'Sectores',
    description: 'Cada actividad tiene sus propios desafíos. En Grupo Venaltec integramos conectividad, ciberseguridad, respaldo de información, energía autónoma e infraestructura digital para ayudar a empresas, cooperativas y comunidades productivas a trabajar de forma más conectada, protegida y organizada. Acercamos tecnología a zonas rurales, altoandinas y lugares de difícil acceso. Evaluamos las necesidades de cada organización y proponemos alternativas acordes con su actividad, ubicación y presupuesto',
    keywords:["Agroindustria rural y pequeños negocios agroindustriales","Cooperativas agrarias y agrícolas","Cooperativas ganaderas y organizaciones pecuarias","Empresas comunales y organizaciones productivas comunales","Productores, asociaciones y comunidades productivas","Minería artesanal y pequeña minería","Gobiernos locales y entidades públicas rurales","Turismo rural, vivencial y de naturaleza","MiPymes rurales y pequeños negocios comerciales","Empresas con operaciones remotas y contratistas","Educación rural y centros de formación","Salud rural y servicios comunitarios","Agua y saneamiento rural"]
}

export default function page(){
    return(
        <>
        <SectoresClient/>
        </>
    );
}
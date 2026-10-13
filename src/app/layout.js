import "./globals.css"
import IconFlotante from "../components/IconFlotante"
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export const metadata = {
  title: {
    template: "%s | Grupo Venaltec",
    default: "Grupo Venaltec"
  },
  description:"Grupo Venaltec impulsa MiPymes peruanas con Starlink, energía solar y ciberseguridad. Conectividad y continuidad en todo el país.",
  keywords:["starlink peru","internet satelital peru","internet para empresas","internet para zonas rurales","energía solar peru","ciberseguridad peru","ciberseguridad para empresas","conectividad rural","mipymes peru","soluciones tecnológicas para pymes"]
}

export default function rootLayout({ children }) {

  return (
    <html lang="es">
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <ReactLenis root options={{anchors: true}}>
        <body>
          {children}
          <IconFlotante/>
        </body>
      </ReactLenis>
    </html>
  )

}
import "./globals.css"
import IconFlotante from "../components/IconFlotante"
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";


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
import "./globals.css"
import IconFlotante from "../components/IconFlotante"

export default function rootLayout({ children }) {
  return (
    <html lang="es">
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <body>
        {children}
        <IconFlotante/>
      </body>
    </html>
  )

}
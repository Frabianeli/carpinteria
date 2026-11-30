import { Catalogo } from "../home/Catalogo"
import { Contacto } from "../home/Contacto"
import { Hero } from "../home/Hero"
import { Nosotros } from "../home/Nosotros"
import { Servicios } from "../home/Servicios"
import { Testimonios } from "../home/Testimonios"

export const Home = () => {
  return (
    <>
        <Hero />

        <Nosotros />

        <Servicios />

        <Catalogo />

        <Contacto />

        <Testimonios />
    </>
  )
}

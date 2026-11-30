
import { PageHeader } from "../../componentes/PageHeader";
import { TiendaContenido } from "./TiendaContenido";

export default function Tienda() {
  

  return (
    <>
      <PageHeader 
        etiqueta="Colección lumbert" 
        titulo="nuestra tienda" 
        subtitulo="Descubre nuestros muebles y diseños en madera."
        />
      <section className="px-6 pb-20 md:px-8 lg:px-16">
        <TiendaContenido />
      </section>
    </>
  );
}

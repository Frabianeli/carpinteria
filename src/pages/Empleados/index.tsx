import { PageHeader } from "../../componentes/PageHeader";
import { EmpleadosTabla } from "./EmpleadosTabla";


export default function Empleados() {
  return (
    <>
      <PageHeader 
        etiqueta="Nuestro equipo" 
        titulo="Empleados" 
        subtitulo="Conoce a las personas que forman parte de nuestro equipo y hacen posible cada proyecto"
      />
      <section className="px-6 pb-20 md:px-8 lg:px-16">
        <EmpleadosTabla />
      </section>

    </>
  );
}

import { ChevronRight, Leaf } from "lucide-react"
import { ProductosCategoria } from "./productos"
import { useCategorias } from "./useCategorias"

export const TiendaContenido = () => {
    const { categorias, cargando, error, hasCategorias, refetch, seleccionarCategoria,
        idcategoriaSeleccionada, nombreCategoriaSeleccionada, totalCategoriaSeleccionada
    } = useCategorias()
    if (cargando) {
        return <p>Cargando...</p>
    }
    if (error) {
        return (
            <div className="rounded-2xl bg-red-50 p-5 text-red-700">
                <p className="font-semibold">Ocurrió un error</p>
                <p className="text-sm">{error}</p>
                <button
                    onClick={() => refetch()}
                    className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white">
                    Reintentar
                </button>
            </div>
        )
    }

    if (!hasCategorias) {
        return <p>No hay Categorias registradas</p>
    }
    return (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">

          <aside className="rounded-3xl bg-[#EFEEE6] py-10 px-8">
            <h2 className="mb-6 flex items-center gap-3 text-lg font-semibold uppercase ">
                <Leaf size={16} color="#C9B987" strokeWidth={3} />
                Categorias
            </h2>
            <ul className="flex flex-col gap-3">
              {categorias.map(({ id, nombre, descripcion, total }) => (
                <li key={nombre} title={descripcion}
                    onClick={() => seleccionarCategoria(id, nombre, total)}
                    className={`inline-flex items-center text-sm transition-colors font-semibold cursor-pointer
                            ${nombreCategoriaSeleccionada === nombre ? "text-[#b34325]" : "hover:text-black"}
                        `}
                    >
                    <ChevronRight size={12} className="mr-2 shrink-0 text-[#b34325]" />
                    {nombre} 
                    <span className={`ml-1 ${nombreCategoriaSeleccionada === nombre ? "text-[#b34325]" : "text-gray-500/80"}`}> ({total})</span>
                </li>
              ))}

            </ul>
          </aside>

          <div >
            <p className="mb-6 text-sm text-[#555555]">
                Hay {totalCategoriaSeleccionada} items en total
            </p>
            <ProductosCategoria codigoCategoria={idcategoriaSeleccionada}/>
          </div>
        </div>
    )
}

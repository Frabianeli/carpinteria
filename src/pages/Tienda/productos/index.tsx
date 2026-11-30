import { CONFIG } from "../../../config"
import { useProductos } from "./useProductos"

interface ProductosProps {
  codigoCategoria: number
}

export const ProductosCategoria = ({ codigoCategoria }: ProductosProps) => {
  const { productos, cargando, error, hasProductos, refetch } = useProductos(codigoCategoria)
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
  if (!hasProductos) {
    return <p>No hay Productos registrados</p>
  }
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {productos.map(({id, imagen, nombre, categoria, descripcion, precio}) => (
        <article key={id} className="group">
          <div className="aspect-square overflow-hidden rounded-2xl">
            <img
              src={CONFIG.API_URL + "/" + imagen}
              alt={nombre}
              loading="lazy"
              decoding="async" 
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="px-1 pt-5">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#b34325]">
              {categoria}
            </p>
            <h3 className="font-semibold transition-colors group-hover:text-[#b34325]">
              {nombre}
            </h3>
            <p className="mt-1 mb-3 line-clamp-2 text-[11px] leading-6 text-[#888888]">
              {descripcion}
            </p>
            <p className="mt-2 text-lg font-semibold ">
              S/ {precio}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
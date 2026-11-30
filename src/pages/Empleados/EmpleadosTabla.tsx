import { useEmpleados } from "./useEmpleados"
import { CONFIG } from "../../config"

export const EmpleadosTabla = () => {
    const query = useEmpleados()
    if (query.isPending) {
        return <p>Cargando...</p>
    }
    if (query.isError) {
        return (
            <div className="rounded-2xl bg-red-50 p-5 text-red-700">
                <p className="font-semibold">Ocurrió un error</p>
                <p className="text-sm">{query.error.message}</p>
                <button
                    onClick={() => query.refetch()}
                    className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white">
                    Reintentar
                </button>
            </div>
        )
    }

    const empleados = query.data
    if (!empleados || empleados.length === 0) {
        return <p>No hay empleados registradas</p>
    }
    return (
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {empleados.map(({id, nombres, apellidos, cargo, correo, imagen, telefono}) => (
                <article key={id} className="group">
                    <figure className="relative aspect-auto overflow-hidden rounded-2xl">
                        <img
                            src={CONFIG.API_URL + "/" + imagen} 
                            alt={nombres}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </figure>
                    <div className="px-2 pt-5 text-center">
                        <h2 className="text-base font-semibold uppercase md:text-lg">
                            {nombres} {apellidos}
                        </h2>
                        <p className="mt-2 text-sm font-medium text-[#999999]">
                            {cargo}
                        </p>
                    </div>
                </article>
            ))}
        </div>
    )
}

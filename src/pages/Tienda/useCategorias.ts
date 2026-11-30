import { useQuery } from "@tanstack/react-query";
import { fetchCategorias } from "../../services/categorias.service";
import { useCallback, useState } from "react";

export const useCategorias = () => {
   const [idcategoriaSeleccionada, setIdcategoriaSeleccionada] = useState(1)
   const [nombreCategoriaSeleccionada, setNombreCategoriaSeleccionada] = useState("Mobiliario")
   const [totalCategoriaSeleccionada, setTotalCategoriaSeleccionada] = useState(10) 

   const { data, isLoading, error, refetch } = useQuery({
   queryKey: ['categorias'],
   queryFn: ({ signal }) => fetchCategorias(signal) 
   })
   const categorias = Array.isArray(data) ? data : []
   const hasCategorias = Array.isArray(data) && data.length > 0

   const seleccionarCategoria = useCallback ((idcategoria: number, nombre: string, total: number) => {
      setIdcategoriaSeleccionada(idcategoria)
      setNombreCategoriaSeleccionada(nombre)
      setTotalCategoriaSeleccionada(total)
   },[])

   return {
      categorias,
      cargando: isLoading,
      error: error ? error.message : null,
      hasCategorias,
      refetch,
      seleccionarCategoria,
      idcategoriaSeleccionada,
      nombreCategoriaSeleccionada,
      totalCategoriaSeleccionada
   }
}


   
   
   
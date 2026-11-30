export interface Categoria {
    id: number;
    nombre: string;
    descripcion: string;
    total: number;
}

export interface RespuestaCategorias {
  succes: boolean;
  data: Categoria[];
}
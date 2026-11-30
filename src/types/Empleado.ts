export interface Empleado {
    id: number;
    nombres: string;
    apellidos: string;
    cargo: string;
    telefono: string;
    correo: string;
    imagen: string;
}

export interface RespuestaEmpleados {
  succes: boolean;
  data: Empleado[];
}
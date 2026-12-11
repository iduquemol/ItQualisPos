export interface IUsuarioAutenticado {
    idUsuario: number;
    nombreUsuario: string;
    idRolUsuario: number;
    emailUsuario: string;
    idVendedor: number | null;
    idSucursalUsuario: number | null;
    idAlmacen: number | null;
    idTercero: number | null;
    idCargoNomina: number | null;
    enviaEventos: boolean | null;
    fechaGrabacionUsuario: string | null;
}

export interface ILoginResponse {
    error: boolean;
    mensaje: string;
    usuario?: IUsuarioAutenticado;
}
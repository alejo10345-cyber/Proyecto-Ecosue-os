 // donacion.model.ts — define la estructura de una donación (externa o interna)
export class Donacion {
  constructor(
    public nombre: string,       // nombre del donante o empresa
    public contacto: string,     // correo de contacto
    public telefono: string,     // teléfono del donante
    public tipoDonacion: string, // categoría (ej: "Ropa", "Alimentos")
    public descripcion: string,  // detalle de los artículos donados
    public fecha: string,        // fecha de registro
    public estado: string        // PENDIENTE, APROBADO, RECIBIDO, RECHAZADO
  ) {}
}
 // personal.model.ts — define la estructura de un miembro del personal
export class Personal {
  constructor(
    public nombre: string,   // nombre completo
    public cargo: string,    // rol (ej: "Educadora", "Coordinadora")
    public correo: string,   // correo institucional
    public telefono: string  // teléfono de contacto
  ) {}
}
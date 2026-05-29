 // nino.model.ts — define la estructura de un niño registrado en la fundación
export class Nino {
  constructor(
    public nombre: string,        // nombre completo
    public edad: number,          // edad en años
    public curso: string,         // grado escolar
    public fechaIngreso: string,  // fecha de ingreso a la fundación
    public observaciones: string  // notas adicionales
  ) {}
}
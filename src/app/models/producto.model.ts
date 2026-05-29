 // producto.model.ts — define la estructura de un producto del inventario
export class Producto {
  constructor(
    // nombre del producto (ej: "Jabones", "Cremas dentales")
    public nombre: string,
    // cantidad de unidades disponibles
    public cantidad: number
  ) {}
}
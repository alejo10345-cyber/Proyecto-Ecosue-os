// inventario.service.ts — maneja el ESTADO GLOBAL del inventario
// cualquier componente que se suscriba aquí recibe los cambios automáticamente

import { Injectable } from '@angular/core'
import { Subject } from 'rxjs'
import { Producto } from '../models/producto.model'
import { DatosService } from './datos.service'

@Injectable({
  providedIn: 'root'
})
export class InventarioService {

  // guarda en memoria los productos traídos de Firebase
  productos: {[llave: string]: Producto} = {}

  // Subject es como un "canal de noticias"
  // cuando el inventario cambia, emitimos aquí y todos los suscritos se enteran
  productosActualizados = new Subject<{[llave: string]: Producto}>()

  constructor(private datosService: DatosService) {}

  // retorna el observable de Firebase para traer los productos
  listarProductos() {
    return this.datosService.listarProductos()
  }

  // guarda un producto nuevo (llave null) o edita uno existente (llave con valor)
  guardarProducto(producto: Producto, llave: string | null = null) {
    if (llave === null) {
      // nuevo producto: Firebase genera el ID automáticamente
      this.datosService.agregarProducto(producto).subscribe(() => {
        this.refrescarProductos()
      })
    } else {
      // editar: usamos la llave existente de Firebase
      this.datosService.modificarProducto(producto, llave).subscribe(() => {
        this.refrescarProductos()
      })
    }
  }

  // elimina un producto y refresca la lista
  eliminarProducto(llave: string) {
    this.datosService.eliminarProducto(llave).subscribe(() => {
      this.refrescarProductos()
    })
  }

  // actualiza el estado local y notifica a todos los componentes suscritos
  // .next() es lo que dispara la actualización en todos los suscriptores
  setProductos(productos: {[llave: string]: Producto}) {
    this.productos = productos
    this.productosActualizados.next(this.productos)
  }

  // retorna un producto específico por su llave de Firebase
  getProductoByLlave(llave: string): Producto | undefined {
    return this.productos[llave]
  }

  // recarga los productos desde Firebase y actualiza el estado global
  private refrescarProductos() {
    this.listarProductos().subscribe((productos) => {
      if (productos) this.setProductos(productos)
    })
  }
}
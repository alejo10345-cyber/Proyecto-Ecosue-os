// inventario.ts — componente padre del inventario
// carga los productos desde Firebase al iniciar (ngOnInit)
// se comunica con el hijo ProductoItemComponent via @Input y @Output
// demuestra: ciclo de vida, estado global, comunicacion padre-hijo

import { Component, OnInit, OnDestroy } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Subscription } from 'rxjs'
import { Producto } from '../models/producto.model'
import { InventarioService } from '../service/inventario.service'

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css'
})
export class InventarioComponent implements OnInit, OnDestroy {

  // objeto con todos los productos traidos de Firebase
  // la llave es el ID generado por Firebase y el valor es el Producto
  productos: {[llave: string]: Producto} = {}

  // controla si el formulario de agregar o editar esta visible
  mostrarFormulario: boolean = false

  // llave del producto que se esta editando, null si es uno nuevo
  llaveEditando: string | null = null

  // variables del formulario conectadas con [(ngModel)]
  nombreInput: string = ''
  cantidadInput: number | null = null

  // mensaje de exito que aparece por 3 segundos al guardar
  mensajeExito: string = ''

  // guardamos la suscripcion para cancelarla en ngOnDestroy
  private suscripcion: Subscription | null = null

  constructor(private inventarioService: InventarioService) {}

  // ngOnInit — ciclo de vida: se ejecuta al terminar de crear el componente
  // cargamos los productos de Firebase y nos suscribimos a cambios futuros
  ngOnInit() {
    // pedimos los productos a Firebase a traves del servicio
    this.inventarioService.listarProductos().subscribe(
      (productos: {[llave: string]: Producto}) => {
        if (productos) {
          // setProductos guarda los datos y notifica a todos los suscriptores
          this.inventarioService.setProductos(productos)
          this.productos = productos
        }
      }
    )

    // nos suscribimos al Subject para recibir actualizaciones en tiempo real
    // cada vez que cambie el inventario este bloque se ejecuta automaticamente
    this.suscripcion = this.inventarioService.productosActualizados.subscribe(
      (productos: {[llave: string]: Producto}) => {
        this.productos = productos
      }
    )
  }

  // retorna las llaves del objeto de productos para iterar con @for en el HTML
  obtenerLlaves(): string[] {
    return this.productos ? Object.keys(this.productos) : []
  }

  // abre el formulario limpio para agregar un producto nuevo
  abrirFormularioNuevo() {
    this.llaveEditando = null
    this.nombreInput = ''
    this.cantidadInput = null
    this.mostrarFormulario = true
  }

  // abre el formulario con los datos del producto a editar
  editarProducto(llave: string) {
    const producto = this.inventarioService.getProductoByLlave(llave)
    if (producto) {
      this.llaveEditando = llave
      this.nombreInput = producto.nombre
      this.cantidadInput = producto.cantidad
      this.mostrarFormulario = true
    }
  }

  // guarda el producto nuevo o editado en Firebase a traves del servicio
  guardar() {
    if (!this.nombreInput.trim() || this.cantidadInput === null) return
    const producto = new Producto(this.nombreInput.trim(), this.cantidadInput)
    // el servicio decide si hace POST (nuevo) o PUT (editar) segun la llave
    this.inventarioService.guardarProducto(producto, this.llaveEditando)
    this.cerrarFormulario()
    this.mostrarMensaje(this.llaveEditando ? 'Producto actualizado' : 'Producto agregado')
  }

  // elimina un producto de Firebase
  eliminarProducto(llave: string) {
    if (confirm('Seguro que deseas eliminar este producto?')) {
      this.inventarioService.eliminarProducto(llave)
      this.mostrarMensaje('Producto eliminado')
    }
  }

  // cierra el formulario y limpia los campos
  cerrarFormulario() {
    this.mostrarFormulario = false
    this.llaveEditando = null
    this.nombreInput = ''
    this.cantidadInput = null
  }

  // retorna la clase CSS segun la cantidad para el indicador semaforo
  getCantidadClase(cantidad: number): string {
    if (cantidad === 0) return 'cantidad-cero'
    if (cantidad <= 5)  return 'cantidad-baja'
    return 'cantidad-normal'
  }

  // muestra un mensaje de exito por 3 segundos y luego lo oculta
  private mostrarMensaje(mensaje: string) {
    this.mensajeExito = mensaje
    setTimeout(() => { this.mensajeExito = '' }, 3000)
  }

  // ngOnDestroy — ciclo de vida: se ejecuta cuando el componente se destruye
  // cancelamos la suscripcion para evitar memory leaks
  ngOnDestroy() {
    if (this.suscripcion) this.suscripcion.unsubscribe()
  }
} 
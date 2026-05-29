// donaciones-internas.ts — componente para gestionar donaciones internas
// misma logica que donaciones externas pero para el nodo donaciones-internas de Firebase

import { Component, OnInit, OnDestroy } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Subscription } from 'rxjs'
import { DonacionesService } from '../service/donaciones.service'

// definimos la interfaz Donacion aqui directamente
// para evitar problemas con el nombre del archivo del modelo
interface Donacion {
  nombre: string       // nombre del donante
  contacto: string     // correo de contacto
  telefono: string     // telefono del donante
  tipoDonacion: string // categoria de la donacion
  descripcion: string  // detalle de los articulos
  fecha: string        // fecha de registro
  estado: string       // PENDIENTE, APROBADO, ENTREGADO, PROGRAMADO
}

@Component({
  selector: 'app-donaciones-internas',
  standalone: true,
  // FormsModule es necesario para usar [(ngModel)] en el formulario
  imports: [FormsModule],
  templateUrl: './donaciones-internas.html',
  styleUrl: './donaciones-internas.css'
})
export class DonacionesInternasComponent implements OnInit, OnDestroy {

  // objeto con todas las donaciones internas traidas de Firebase
  // la llave es el ID generado por Firebase
  donaciones: {[llave: string]: Donacion} = {}

  // controla la visibilidad del formulario
  mostrarFormulario: boolean = false

  // llave del registro que se esta editando, null si es nuevo
  llaveEditando: string | null = null

  // variables del formulario conectadas con [(ngModel)]
  nombreInput: string = ''
  contactoInput: string = ''
  telefonoInput: string = ''
  tipoDonacionInput: string = ''
  descripcionInput: string = ''
  fechaInput: string = ''
  estadoInput: string = 'PENDIENTE'

  // estados disponibles para el selector del formulario
  estados: string[] = ['PENDIENTE', 'APROBADO', 'ENTREGADO', 'PROGRAMADO']

  // mensaje de exito que aparece por 3 segundos al guardar
  mensajeExito: string = ''

  // guardamos la suscripcion para cancelarla en ngOnDestroy
  private suscripcion: Subscription | null = null

  // inyectamos el servicio que maneja el estado global de donaciones
  constructor(private donacionesService: DonacionesService) {}

  // ngOnInit — ciclo de vida: se ejecuta al terminar de crear el componente
  // cargamos las donaciones de Firebase y nos suscribimos a cambios futuros
  ngOnInit() {
    this.donacionesService.listarDonacionesInternas().subscribe((donaciones: any) => {
      if (donaciones) {
        // setDonacionesInternas guarda los datos y notifica a los suscriptores
        this.donacionesService.setDonacionesInternas(donaciones)
        this.donaciones = donaciones
      }
    })

    // nos suscribimos al Subject para recibir actualizaciones en tiempo real
    this.suscripcion = this.donacionesService.donacionesInternasActualizadas.subscribe((donaciones: any) => {
      this.donaciones = donaciones
    })
  }

  // retorna las llaves del objeto para iterar con @for en el HTML
  obtenerLlaves(): string[] {
    return this.donaciones ? Object.keys(this.donaciones) : []
  }

  // abre el formulario limpio para registrar una donacion nueva
  abrirFormularioNuevo() {
    this.llaveEditando = null
    this.nombreInput = ''
    this.contactoInput = ''
    this.telefonoInput = ''
    this.tipoDonacionInput = ''
    this.descripcionInput = ''
    this.fechaInput = new Date().toISOString().slice(0, 10)
    this.estadoInput = 'PENDIENTE'
    this.mostrarFormulario = true
  }

  // abre el formulario con los datos de la donacion a editar
  editarDonacion(llave: string) {
    const d = this.donacionesService.getDonacionInternaByLlave(llave)
    if (d) {
      this.llaveEditando = llave
      this.nombreInput = d.nombre
      this.contactoInput = d.contacto
      this.telefonoInput = d.telefono
      this.tipoDonacionInput = d.tipoDonacion
      this.descripcionInput = d.descripcion
      this.fechaInput = d.fecha
      this.estadoInput = d.estado
      this.mostrarFormulario = true
    }
  }

  // guarda la donacion nueva o editada en Firebase a traves del servicio
  guardar() {
    if (!this.nombreInput.trim()) return
    const donacion = {
      nombre: this.nombreInput.trim(),
      contacto: this.contactoInput.trim(),
      telefono: this.telefonoInput.trim(),
      tipoDonacion: this.tipoDonacionInput.trim(),
      descripcion: this.descripcionInput.trim(),
      fecha: this.fechaInput,
      estado: this.estadoInput
    }
    // el servicio decide si hace POST (nuevo) o PUT (editar) segun la llave
    this.donacionesService.guardarDonacionInterna(donacion as any, this.llaveEditando)
    this.cerrarFormulario()
    this.mostrarMensaje(this.llaveEditando ? 'Donacion actualizada' : 'Donacion registrada')
  }

  // elimina una donacion de Firebase
  eliminarDonacion(llave: string) {
    if (confirm('Deseas eliminar esta donacion?')) {
      this.donacionesService.eliminarDonacionInterna(llave)
      this.mostrarMensaje('Donacion eliminada')
    }
  }

  // retorna la clase CSS del badge segun el estado de la donacion
  getBadgeClase(estado: string): string {
    const mapa: {[k: string]: string} = {
      'PENDIENTE': 'badge-pendiente',
      'APROBADO': 'badge-aprobado',
      'ENTREGADO': 'badge-entregado',
      'PROGRAMADO': 'badge-programado'
    }
    return mapa[estado] || ''
  }

  // cierra el formulario y limpia los campos
  cerrarFormulario() {
    this.mostrarFormulario = false
    this.llaveEditando = null
  }

  // muestra un mensaje de exito por 3 segundos y luego lo oculta
  private mostrarMensaje(mensaje: string) {
    this.mensajeExito = mensaje
    setTimeout(() => { this.mensajeExito = '' }, 3000)
  }

  // ngOnDestroy — ciclo de vida: cancela la suscripcion al destruirse el componente
  ngOnDestroy() {
    if (this.suscripcion) this.suscripcion.unsubscribe()
  }
}
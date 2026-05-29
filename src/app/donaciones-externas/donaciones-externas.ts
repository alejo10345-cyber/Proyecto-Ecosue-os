// donaciones-externas.ts — componente para gestionar donaciones externas
// carga donaciones desde Firebase, permite agregar, editar y eliminar
// demuestra: ngOnInit, ngOnDestroy, estado global, @for, @if, two-way binding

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
  estado: string       // PENDIENTE, APROBADO, RECIBIDO, RECHAZADO
}

@Component({
  selector: 'app-donaciones-externas',
  standalone: true,
  // FormsModule es necesario para usar [(ngModel)] en el formulario
  imports: [FormsModule],
  templateUrl: './donaciones-externas.html',
  styleUrl: './donaciones-externas.css'
})
export class DonacionesExternasComponent implements OnInit, OnDestroy {

  // objeto con todas las donaciones externas traidas de Firebase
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
  estados: string[] = ['PENDIENTE', 'APROBADO', 'RECIBIDO', 'RECHAZADO']

  // mensaje de exito que aparece por 3 segundos al guardar
  mensajeExito: string = ''

  // guardamos la suscripcion para cancelarla en ngOnDestroy
  private suscripcion: Subscription | null = null

  // inyectamos el servicio que maneja el estado global de donaciones
  constructor(private donacionesService: DonacionesService) {}

  // ngOnInit — ciclo de vida: se ejecuta al terminar de crear el componente
  // cargamos las donaciones de Firebase y nos suscribimos a cambios futuros
  ngOnInit() {
    this.donacionesService.listarDonacionesExternas().subscribe((donaciones: any) => {
      if (donaciones) {
        // setDonacionesExternas guarda los datos y notifica a los suscriptores
        this.donacionesService.setDonacionesExternas(donaciones)
        this.donaciones = donaciones
      }
    })

    // nos suscribimos al Subject para recibir actualizaciones en tiempo real
    this.suscripcion = this.donacionesService.donacionesExternasActualizadas.subscribe((donaciones: any) => {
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
    const d = this.donacionesService.getDonacionExternaByLlave(llave)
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
    this.donacionesService.guardarDonacionExterna(donacion as any, this.llaveEditando)
    this.cerrarFormulario()
    this.mostrarMensaje(this.llaveEditando ? 'Donacion actualizada' : 'Donacion registrada')
  }

  // elimina una donacion de Firebase
  eliminarDonacion(llave: string) {
    if (confirm('Deseas eliminar esta donacion?')) {
      this.donacionesService.eliminarDonacionExterna(llave)
      this.mostrarMensaje('Donacion eliminada')
    }
  }

  // retorna la clase CSS del badge segun el estado de la donacion
  getBadgeClase(estado: string): string {
    const mapa: {[k: string]: string} = {
      'PENDIENTE': 'badge-pendiente',
      'APROBADO': 'badge-aprobado',
      'RECIBIDO': 'badge-recibido',
      'RECHAZADO': 'badge-rechazado'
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
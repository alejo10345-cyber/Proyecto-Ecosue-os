// personal.ts — componente para gestionar el personal de la fundacion
// implementa el mismo patron CRUD con Firebase que los demas modulos

import { Component, OnInit, OnDestroy } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Subscription } from 'rxjs'
import { PersonalService } from '../service/personal.service'

// definimos la interfaz Personal aqui para evitar problemas con el casing del archivo
interface Personal {
  nombre: string   // nombre completo
  cargo: string    // rol en la fundacion
  correo: string   // correo institucional
  telefono: string // telefono de contacto
}

@Component({
  selector: 'app-personal',
  standalone: true,
  // FormsModule es necesario para usar [(ngModel)] en el formulario
  imports: [FormsModule],
  templateUrl: './personal.html',
  styleUrl: './personal.css'
})
export class PersonalComponent implements OnInit, OnDestroy {

  // objeto con todo el personal traido de Firebase
  personal: {[llave: string]: Personal} = {}

  // controla la visibilidad del formulario
  mostrarFormulario: boolean = false

  // llave del registro que se esta editando, null si es nuevo
  llaveEditando: string | null = null

  // variables del formulario conectadas con [(ngModel)]
  nombreInput: string = ''
  cargoInput: string = ''
  correoInput: string = ''
  telefonoInput: string = ''

  // mensaje de exito que aparece por 3 segundos al guardar
  mensajeExito: string = ''

  // guardamos la suscripcion para cancelarla en ngOnDestroy
  private suscripcion: Subscription | null = null

  // inyectamos el servicio que maneja el estado global del personal
  constructor(private personalService: PersonalService) {}

  // ngOnInit — ciclo de vida: se ejecuta al terminar de crear el componente
  // cargamos el personal de Firebase y nos suscribimos a cambios futuros
  ngOnInit() {
    this.personalService.listarPersonal().subscribe((personal: any) => {
      if (personal) {
        // setPersonal guarda los datos y notifica a los suscriptores
        this.personalService.setPersonal(personal)
        this.personal = personal
      }
    })

    // nos suscribimos al Subject para recibir actualizaciones en tiempo real
    this.suscripcion = this.personalService.personalActualizado.subscribe((personal: any) => {
      this.personal = personal
    })
  }

  // retorna las llaves del objeto para iterar con @for en el HTML
  obtenerLlaves(): string[] {
    return this.personal ? Object.keys(this.personal) : []
  }

  // abre el formulario limpio para agregar un miembro nuevo
  abrirFormularioNuevo() {
    this.llaveEditando = null
    this.nombreInput = ''
    this.cargoInput = ''
    this.correoInput = ''
    this.telefonoInput = ''
    this.mostrarFormulario = true
  }

  // abre el formulario con los datos del miembro a editar
  editarPersonal(llave: string) {
    const p = this.personalService.getPersonalByLlave(llave)
    if (p) {
      this.llaveEditando = llave
      this.nombreInput = p.nombre
      this.cargoInput = p.cargo
      this.correoInput = p.correo
      this.telefonoInput = p.telefono
      this.mostrarFormulario = true
    }
  }

  // guarda el miembro nuevo o editado en Firebase a traves del servicio
  guardar() {
    if (!this.nombreInput.trim()) return
    const persona = {
      nombre: this.nombreInput.trim(),
      cargo: this.cargoInput.trim(),
      correo: this.correoInput.trim(),
      telefono: this.telefonoInput.trim()
    }
    // el servicio decide si hace POST (nuevo) o PUT (editar) segun la llave
    this.personalService.guardarPersonal(persona as any, this.llaveEditando)
    this.cerrarFormulario()
    this.mostrarMensaje(this.llaveEditando ? 'Personal actualizado' : 'Personal registrado')
  }

  // elimina un miembro del personal de Firebase
  eliminarPersonal(llave: string) {
    if (confirm('Deseas eliminar este miembro del personal?')) {
      this.personalService.eliminarPersonal(llave)
      this.mostrarMensaje('Personal eliminado')
    }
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
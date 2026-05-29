// ninos-actuales.ts — componente para gestionar los ninos registrados

import { Component, OnInit, OnDestroy } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Subscription } from 'rxjs'
import { NinosService } from '../service/ninos.service'

@Component({
  selector: 'app-ninos-actuales',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ninos-actuales.html',
  styleUrl: './ninos-actuales.css'
})
export class NinosActualesComponent implements OnInit, OnDestroy {

  ninos: {[llave: string]: any} = {}
  mostrarFormulario: boolean = false
  llaveEditando: string | null = null
  nombreInput: string = ''
  edadInput: number | null = null
  cursoInput: string = ''
  fechaIngresoInput: string = ''
  observacionesInput: string = ''
  mensajeExito: string = ''
  private suscripcion: Subscription | null = null

  constructor(private ninosService: NinosService) {}

  ngOnInit() {
    this.ninosService.listarNinos().subscribe((ninos: any) => {
      if (ninos) {
        this.ninosService.setNinos(ninos)
        this.ninos = ninos
      }
    })
    this.suscripcion = this.ninosService.ninosActualizados.subscribe((ninos: any) => {
      this.ninos = ninos
    })
  }

  obtenerLlaves(): string[] {
    return this.ninos ? Object.keys(this.ninos) : []
  }

  abrirFormularioNuevo() {
    this.llaveEditando = null
    this.nombreInput = ''
    this.edadInput = null
    this.cursoInput = ''
    this.fechaIngresoInput = new Date().toISOString().slice(0, 10)
    this.observacionesInput = ''
    this.mostrarFormulario = true
  }

  editarNino(llave: string) {
    const n = this.ninosService.getNinoByLlave(llave)
    if (n) {
      this.llaveEditando = llave
      this.nombreInput = n.nombre
      this.edadInput = n.edad
      this.cursoInput = n.curso
      this.fechaIngresoInput = n.fechaIngreso
      this.observacionesInput = n.observaciones
      this.mostrarFormulario = true
    }
  }

  guardar() {
    if (!this.nombreInput.trim() || this.edadInput === null) return
    const nino = {
      nombre: this.nombreInput.trim(),
      edad: this.edadInput,
      curso: this.cursoInput.trim(),
      fechaIngreso: this.fechaIngresoInput,
      observaciones: this.observacionesInput.trim()
    }
    this.ninosService.guardarNino(nino, this.llaveEditando)
    this.cerrarFormulario()
    this.mostrarMensaje(this.llaveEditando ? 'Nino actualizado' : 'Nino registrado')
  }

  eliminarNino(llave: string) {
    if (confirm('Deseas eliminar este registro?')) {
      this.ninosService.eliminarNino(llave)
      this.mostrarMensaje('Nino eliminado')
    }
  }

  cerrarFormulario() {
    this.mostrarFormulario = false
    this.llaveEditando = null
  }

  private mostrarMensaje(mensaje: string) {
    this.mensajeExito = mensaje
    setTimeout(() => { this.mensajeExito = '' }, 3000)
  }

  ngOnDestroy() {
    if (this.suscripcion) this.suscripcion.unsubscribe()
  }
}
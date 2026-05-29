 // donaciones.service.ts — maneja el estado global de donaciones externas e internas

import { Injectable } from '@angular/core'
import { Subject } from 'rxjs'
import { Donacion } from '../models/donacion.model'
import { DatosService } from './datos.service'

@Injectable({
  providedIn: 'root'
})
export class DonacionesService {

  // estado local de cada tipo de donación
  donacionesExternas: {[llave: string]: Donacion} = {}
  donacionesInternas: {[llave: string]: Donacion} = {}

  // Subject para notificar cambios a los componentes suscritos
  donacionesExternasActualizadas = new Subject<{[llave: string]: Donacion}>()
  donacionesInternasActualizadas = new Subject<{[llave: string]: Donacion}>()

  constructor(private datosService: DatosService) {}

  // EXTERNAS 

  listarDonacionesExternas() {
    return this.datosService.listarDonacionesExternas()
  }

  guardarDonacionExterna(donacion: Donacion, llave: string | null = null) {
    if (llave === null) {
      this.datosService.agregarDonacionExterna(donacion).subscribe(() => {
        this.refrescarExternas()
      })
    } else {
      this.datosService.modificarDonacionExterna(donacion, llave).subscribe(() => {
        this.refrescarExternas()
      })
    }
  }

  eliminarDonacionExterna(llave: string) {
    this.datosService.eliminarDonacionExterna(llave).subscribe(() => {
      this.refrescarExternas()
    })
  }

  setDonacionesExternas(donaciones: {[llave: string]: Donacion}) {
    this.donacionesExternas = donaciones
    this.donacionesExternasActualizadas.next(this.donacionesExternas)
  }

  getDonacionExternaByLlave(llave: string): Donacion | undefined {
    return this.donacionesExternas[llave]
  }

  private refrescarExternas() {
    this.listarDonacionesExternas().subscribe((donaciones) => {
      if (donaciones) this.setDonacionesExternas(donaciones)
    })
  }

  // ─── INTERNAS ─────────────────────────────────────────────────

  listarDonacionesInternas() {
    return this.datosService.listarDonacionesInternas()
  }

  guardarDonacionInterna(donacion: Donacion, llave: string | null = null) {
    if (llave === null) {
      this.datosService.agregarDonacionInterna(donacion).subscribe(() => {
        this.refrescarInternas()
      })
    } else {
      this.datosService.modificarDonacionInterna(donacion, llave).subscribe(() => {
        this.refrescarInternas()
      })
    }
  }

  eliminarDonacionInterna(llave: string) {
    this.datosService.eliminarDonacionInterna(llave).subscribe(() => {
      this.refrescarInternas()
    })
  }

  setDonacionesInternas(donaciones: {[llave: string]: Donacion}) {
    this.donacionesInternas = donaciones
    this.donacionesInternasActualizadas.next(this.donacionesInternas)
  }

  getDonacionInternaByLlave(llave: string): Donacion | undefined {
    return this.donacionesInternas[llave]
  }

  private refrescarInternas() {
    this.listarDonacionesInternas().subscribe((donaciones) => {
      if (donaciones) this.setDonacionesInternas(donaciones)
    })
  }
}
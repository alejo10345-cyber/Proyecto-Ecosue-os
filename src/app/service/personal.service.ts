 // personal.service.ts — maneja el estado global del personal de la fundación

import { Injectable } from '@angular/core'
import { Subject } from 'rxjs'
import { Personal } from '../models/personal.model'
import { DatosService } from './datos.service'

@Injectable({
  providedIn: 'root'
})
export class PersonalService {

  personal: {[llave: string]: Personal} = {}
  personalActualizado = new Subject<{[llave: string]: Personal}>()

  constructor(private datosService: DatosService) {}

  listarPersonal() {
    return this.datosService.listarPersonal()
  }

  guardarPersonal(persona: Personal, llave: string | null = null) {
    if (llave === null) {
      this.datosService.agregarPersonal(persona).subscribe(() => {
        this.refrescarPersonal()
      })
    } else {
      this.datosService.modificarPersonal(persona, llave).subscribe(() => {
        this.refrescarPersonal()
      })
    }
  }

  eliminarPersonal(llave: string) {
    this.datosService.eliminarPersonal(llave).subscribe(() => {
      this.refrescarPersonal()
    })
  }

  setPersonal(personal: {[llave: string]: Personal}) {
    this.personal = personal
    this.personalActualizado.next(this.personal)
  }

  getPersonalByLlave(llave: string): Personal | undefined {
    return this.personal[llave]
  }

  private refrescarPersonal() {
    this.listarPersonal().subscribe((personal) => {
      if (personal) this.setPersonal(personal)
    })
  }
}
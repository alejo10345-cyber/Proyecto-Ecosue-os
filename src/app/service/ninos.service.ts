 // ninos.service.ts — maneja el estado global de los ninos registrados

import { Injectable } from '@angular/core'
import { Subject } from 'rxjs'
import { DatosService } from './datos.service'

// definimos la interfaz aqui para evitar el problema con la n
interface Nino {
  nombre: string
  edad: number
  curso: string
  fechaIngreso: string
  observaciones: string
}

@Injectable({
  providedIn: 'root'
})
export class NinosService {

  ninos: {[llave: string]: Nino} = {}
  ninosActualizados = new Subject<{[llave: string]: Nino}>()

  constructor(private datosService: DatosService) {}

  listarNinos() {
    return this.datosService.listarNinos()
  }

  guardarNino(nino: any, llave: string | null = null) {
    if (llave === null) {
      this.datosService.agregarNino(nino).subscribe(() => {
        this.refrescarNinos()
      })
    } else {
      this.datosService.modificarNino(nino, llave).subscribe(() => {
        this.refrescarNinos()
      })
    }
  }

  eliminarNino(llave: string) {
    this.datosService.eliminarNino(llave).subscribe(() => {
      this.refrescarNinos()
    })
  }

  setNinos(ninos: {[llave: string]: Nino}) {
    this.ninos = ninos
    this.ninosActualizados.next(this.ninos)
  }

  getNinoByLlave(llave: string): Nino | undefined {
    return this.ninos[llave]
  }

  private refrescarNinos() {
    this.listarNinos().subscribe((ninos: any) => {
      if (ninos) this.setNinos(ninos)
    })
  }
}
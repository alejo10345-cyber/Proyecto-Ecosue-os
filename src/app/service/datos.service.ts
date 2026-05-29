// datos.service.ts — servicio que habla directamente con Firebase

import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'

import { Producto } from '../models/producto.model'
import { Donacion } from '../models/Donacion.model'
import { Personal } from '../models/Personal.model'

// definimos Nino aqui directamente para evitar problema con la n del archivo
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
export class DatosService {

  private url = 'https://nuestra-aplicacion-default-rtdb.firebaseio.com/'

  constructor(private httpClient: HttpClient) {}

  // INVENTARIO
  listarProductos(): Observable<{[llave: string]: Producto}> {
    return this.httpClient.get<{[llave: string]: Producto}>(this.url + 'inventario.json')
  }
  agregarProducto(producto: Producto): Observable<any> {
    return this.httpClient.post(`${this.url}inventario.json`, producto)
  }
  modificarProducto(producto: Producto, llave: string): Observable<any> {
    return this.httpClient.put(`${this.url}inventario/${llave}.json`, producto)
  }
  eliminarProducto(llave: string): Observable<any> {
    return this.httpClient.delete(`${this.url}inventario/${llave}.json`)
  }

  // DONACIONES EXTERNAS
  listarDonacionesExternas(): Observable<{[llave: string]: Donacion}> {
    return this.httpClient.get<{[llave: string]: Donacion}>(this.url + 'donaciones-externas.json')
  }
  agregarDonacionExterna(donacion: Donacion): Observable<any> {
    return this.httpClient.post(`${this.url}donaciones-externas.json`, donacion)
  }
  modificarDonacionExterna(donacion: Donacion, llave: string): Observable<any> {
    return this.httpClient.put(`${this.url}donaciones-externas/${llave}.json`, donacion)
  }
  eliminarDonacionExterna(llave: string): Observable<any> {
    return this.httpClient.delete(`${this.url}donaciones-externas/${llave}.json`)
  }

  // DONACIONES INTERNAS
  listarDonacionesInternas(): Observable<{[llave: string]: Donacion}> {
    return this.httpClient.get<{[llave: string]: Donacion}>(this.url + 'donaciones-internas.json')
  }
  agregarDonacionInterna(donacion: Donacion): Observable<any> {
    return this.httpClient.post(`${this.url}donaciones-internas.json`, donacion)
  }
  modificarDonacionInterna(donacion: Donacion, llave: string): Observable<any> {
    return this.httpClient.put(`${this.url}donaciones-internas/${llave}.json`, donacion)
  }
  eliminarDonacionInterna(llave: string): Observable<any> {
    return this.httpClient.delete(`${this.url}donaciones-internas/${llave}.json`)
  }

  // PERSONAL
  listarPersonal(): Observable<{[llave: string]: Personal}> {
    return this.httpClient.get<{[llave: string]: Personal}>(this.url + 'personal.json')
  }
  agregarPersonal(persona: Personal): Observable<any> {
    return this.httpClient.post(`${this.url}personal.json`, persona)
  }
  modificarPersonal(persona: Personal, llave: string): Observable<any> {
    return this.httpClient.put(`${this.url}personal/${llave}.json`, persona)
  }
  eliminarPersonal(llave: string): Observable<any> {
    return this.httpClient.delete(`${this.url}personal/${llave}.json`)
  }

  // NINOS
  listarNinos(): Observable<any> {
    return this.httpClient.get<any>(this.url + 'ninos.json')
  }
  agregarNino(nino: any): Observable<any> {
    return this.httpClient.post(`${this.url}ninos.json`, nino)
  }
  modificarNino(nino: any, llave: string): Observable<any> {
    return this.httpClient.put(`${this.url}ninos/${llave}.json`, nino)
  }
  eliminarNino(llave: string): Observable<any> {
    return this.httpClient.delete(`${this.url}ninos/${llave}.json`)
  }
}
// dashboard.ts — componente del panel principal del sistema
// solo accesible si el usuario esta logueado (protegido por authGuard)
// demuestra: ngOnInit, ngOnDestroy, suscripcion a Subjects, cierre de sesion

import { Component, OnInit, OnDestroy } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { Subscription } from 'rxjs'
import { sesion } from '../guards/auth.guard'
import { InventarioService } from '../service/inventario.service'
import { DonacionesService } from '../service/donaciones.service'

// definimos las interfaces aqui para evitar problemas con el casing de los archivos
interface Producto {
  nombre: string
  cantidad: number
}

interface Donacion {
  nombre: string
  contacto: string
  telefono: string
  tipoDonacion: string
  descripcion: string
  fecha: string
  estado: string
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // RouterLink permite usar routerLink en el HTML para navegar entre rutas
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit, OnDestroy {

  // contadores que se muestran en las tarjetas del dashboard
  totalProductos: number = 0
  totalDonacionesExternas: number = 0
  totalDonacionesInternas: number = 0

  // guardamos las suscripciones para cancelarlas en ngOnDestroy
  // esto evita memory leaks cuando el usuario navega a otra ruta
  private subInventario: Subscription | null = null
  private subDonExt: Subscription | null = null
  private subDonInt: Subscription | null = null

  constructor(
    private router: Router,
    private inventarioService: InventarioService,
    private donacionesService: DonacionesService
  ) {}

  // ngOnInit — ciclo de vida: se ejecuta cuando el componente termina de crearse
  // cargamos los datos de Firebase y nos suscribimos a cambios futuros
  ngOnInit() {
    // cargamos los productos desde Firebase
    this.inventarioService.listarProductos().subscribe((productos: any) => {
      if (productos) {
        this.totalProductos = Object.keys(productos).length
        this.inventarioService.setProductos(productos)
      }
    })

    // cargamos las donaciones externas desde Firebase
    this.donacionesService.listarDonacionesExternas().subscribe((donaciones: any) => {
      if (donaciones) {
        this.totalDonacionesExternas = Object.keys(donaciones).length
        this.donacionesService.setDonacionesExternas(donaciones)
      }
    })

    // cargamos las donaciones internas desde Firebase
    this.donacionesService.listarDonacionesInternas().subscribe((donaciones: any) => {
      if (donaciones) {
        this.totalDonacionesInternas = Object.keys(donaciones).length
        this.donacionesService.setDonacionesInternas(donaciones)
      }
    })

    // nos suscribimos al Subject de inventario para recibir actualizaciones
    // cada vez que cambie el inventario este bloque se ejecuta automaticamente
    this.subInventario = this.inventarioService.productosActualizados.subscribe((productos: any) => {
      this.totalProductos = productos ? Object.keys(productos).length : 0
    })

    // nos suscribimos al Subject de donaciones externas
    this.subDonExt = this.donacionesService.donacionesExternasActualizadas.subscribe((donaciones: any) => {
      this.totalDonacionesExternas = donaciones ? Object.keys(donaciones).length : 0
    })

    // nos suscribimos al Subject de donaciones internas
    this.subDonInt = this.donacionesService.donacionesInternasActualizadas.subscribe((donaciones: any) => {
      this.totalDonacionesInternas = donaciones ? Object.keys(donaciones).length : 0
    })
  }

  // cierra la sesion del usuario y lo redirige al login
  cerrarSesion() {
    sesion.estaLogueado = false
    this.router.navigate(['/login'])
  }

  // ngOnDestroy — ciclo de vida: se ejecuta cuando el componente se destruye
  // cancelamos todas las suscripciones activas para evitar memory leaks
  ngOnDestroy() {
    if (this.subInventario) this.subInventario.unsubscribe()
    if (this.subDonExt)     this.subDonExt.unsubscribe()
    if (this.subDonInt)     this.subDonInt.unsubscribe()
  }
}
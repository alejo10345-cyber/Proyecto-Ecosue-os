// app.ts — componente raíz de la aplicación
// es el primero que carga Angular y contiene la barra de navegación
// todos los demás componentes se cargan dentro del router-outlet de su HTML

import { Component } from '@angular/core'
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'
import { CommonModule } from '@angular/common'
import { sesion } from './guards/auth.guard'

@Component({
  selector: 'app-root',
  standalone: true,
  // RouterOutlet permite usar <router-outlet> en el HTML
  // RouterLink permite usar routerLink en los enlaces
  // RouterLinkActive agrega clase CSS al enlace de la ruta activa
  // CommonModule permite usar *ngIf en el HTML
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {

  // título de la aplicación mostrado en la barra de navegación
  titulo = 'Fundación Ecosueños'

  // exponemos el objeto sesion para que el HTML pueda consultar
  // si el usuario está logueado y mostrar u ocultar el menú
  sesion = sesion
}
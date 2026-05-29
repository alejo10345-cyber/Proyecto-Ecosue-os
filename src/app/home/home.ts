// home.ts — componente de la pagina de inicio
// muestra la informacion institucional de la Fundacion Ecosuenos
// demuestra el uso de @for para recorrer un array en el HTML

import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

  // array de valores institucionales de la fundacion
  // los recorremos en el HTML con @for para mostrarlos como chips
  valores: string[] = [
    'Amor',
    'Compromiso',
    'Confianza',
    'Integridad',
    'Servicio',
    'Responsabilidad',
    'Conciencia'
  ]
}
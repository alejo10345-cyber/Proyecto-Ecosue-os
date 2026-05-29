// login.ts — componente de inicio de sesion
// el usuario ingresa su contrasena y si es correcta activa la sesion
// demuestra: two-way binding con ngModel, @if, inyeccion del Router

import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Router } from '@angular/router'
import { sesion } from '../guards/auth.guard'

@Component({
  selector: 'app-login',
  standalone: true,
  // FormsModule es necesario para usar [(ngModel)] en el input del HTML
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  // variable conectada al input de contrasena con two-way binding [(ngModel)]
  // cuando el usuario escribe, esta variable se actualiza automaticamente
  password: string = ''

  // controla si se muestra el mensaje de error de contrasena incorrecta
  error: boolean = false

  // inyectamos Router para navegar al dashboard despues del login exitoso
  constructor(private router: Router) {}

  // funcion que se ejecuta cuando el usuario hace clic en Entrar
  entrar() {
    if (this.password === 'ecosuenos2024') {
      // contrasena correcta: activamos la sesion y navegamos al dashboard
      sesion.estaLogueado = true
      this.error = false
      this.router.navigate(['/dashboard'])
    } else {
      // contrasena incorrecta: mostramos el mensaje de error
      this.error = true
    }
  }
}
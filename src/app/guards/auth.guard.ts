 // auth.guard.ts — el "portero" de las rutas protegidas
// Angular ejecuta este guard ANTES de entrar a cualquier ruta protegida
// si el usuario no está logueado, lo redirige al login automáticamente

import { inject } from '@angular/core'
import { CanActivateFn, Router } from '@angular/router'

// objeto que guarda el estado de sesión del usuario
// lo exportamos para poder modificarlo desde el componente Login
export const sesion = { estaLogueado: false }

// authGuard es la función que Angular llama antes de activar una ruta protegida
// retorna true si puede entrar, false si no (y redirige al login)
export const authGuard: CanActivateFn = (route, state) => {

  // inyectamos el Router para poder redirigir si no está logueado
  const router = inject(Router)

  if (sesion.estaLogueado) {
    // usuario autenticado: puede acceder
    return true
  } else {
    // usuario no autenticado: lo mandamos al login
    router.navigate(['/login'])
    return false
  }
}
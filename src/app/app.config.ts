// app.config.ts — configuración global de la aplicación
// aquí registramos todo lo que Angular necesita para funcionar

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core'
import { provideRouter } from '@angular/router'
import { provideHttpClient } from '@angular/common/http'
import { routes } from './app.routes'

export const appConfig: ApplicationConfig = {
  providers: [
    // optimiza la detección de cambios en la app
    provideZoneChangeDetection({ eventCoalescing: true }),

    // registra las rutas definidas en app.routes.ts
    provideRouter(routes),

    // registra HttpClient para que los servicios puedan hacer peticiones a Firebase
    provideHttpClient()
  ]
}
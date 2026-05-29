// app.routes.ts — define todas las rutas de la aplicacion
// cada ruta mapea una URL a un componente
// esto es lo que hace que la app sea una SPA (no recarga la pagina al navegar)

import { Routes } from '@angular/router'
import { authGuard } from './guards/auth.guard'

import { HomeComponent } from './home/home'
import { LoginComponent } from './login/login'
import { DashboardComponent } from './dashboard/dashboard'
import { InventarioComponent } from './inventario/inventario'
import { DonacionesExternasComponent } from './donaciones-externas/donaciones-externas'
import { DonacionesInternasComponent } from './donaciones-internas/donaciones-internas'
import { PersonalComponent } from './personal/personal'
import { NinosActualesComponent } from './ninos-actuales/ninos-actuales'

export const routes: Routes = [

  // ruta raiz: redirige a /home por defecto
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // rutas publicas: cualquiera puede entrar sin loguearse
  { path: 'home',  component: HomeComponent },
  { path: 'login', component: LoginComponent },

  // rutas protegidas: el guard verifica que el usuario este logueado
  { path: 'dashboard',           component: DashboardComponent,          canActivate: [authGuard] },
  { path: 'inventario',          component: InventarioComponent,         canActivate: [authGuard] },
  { path: 'donaciones-externas', component: DonacionesExternasComponent, canActivate: [authGuard] },
  { path: 'donaciones-internas', component: DonacionesInternasComponent, canActivate: [authGuard] },
  { path: 'personal',            component: PersonalComponent,           canActivate: [authGuard] },
  { path: 'ninos-actuales',      component: NinosActualesComponent,      canActivate: [authGuard] },

  // ruta comodin: cualquier URL que no exista redirige al home
  { path: '**', redirectTo: 'home' }
]
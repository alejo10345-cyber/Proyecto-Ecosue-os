import { Component } from '@angular/core';

@Component({
  selector: 'app-donaciones-internas',
  standalone: true,
  imports: [],
  templateUrl: './donaciones-internas.html',
  styleUrl: './donaciones-internas.css'
})
export class DonacionesInternasComponent {
  donaciones = [
    {
      nombre: 'Juan Carlos Pérez González',
      fecha: '20 Oct 2025',
      email: 'juan.perez@email.com',
      telefono: '310 555 1234',
      direccion: 'Calle 45 #12-34, Bogotá',
      descripcion: 'Alimentos (Arroz, pasta, aceite) - 50kg',
      estado: 'ENTREGADO'
    },
    {
      nombre: 'Ana Sofía Martínez',
      fecha: '10 Nov 2025',
      email: 'ana.martinez@email.com',
      telefono: '315 222 3344',
      direccion: 'Carrera 10 #22-15, Bogotá',
      descripcion: 'Útiles escolares - 20 kits',
      estado: 'PENDIENTE'
    }
  ];
}
import { Component } from '@angular/core';

@Component({
  selector: 'app-chicos',
  standalone: true,
  imports: [],
  templateUrl: './chicos.html',
  styleUrl: './chicos.css'
})
export class ChicosComponent {
  chicos = [
    {
      nombre: 'Samuel Herrera Díaz',
      fecha: '20 Oct 2025',
      email: 'samuel.herrera@email.com',
      telefono: '300 123 4567',
      direccion: 'Calle 10 #5-20, Cali',
      descripcion: 'Útiles escolares - 30 kits escolares',
      estado: 'PENDIENTE'
    },
    {
      nombre: 'Valentina Torres Gómez',
      fecha: '05 Nov 2025',
      email: 'val.torres@email.com',
      telefono: '301 987 6543',
      direccion: 'Carrera 8 #12-34, Bogotá',
      descripcion: 'Ropa y calzado talla 6',
      estado: 'ACTIVO'
    }
  ];
}
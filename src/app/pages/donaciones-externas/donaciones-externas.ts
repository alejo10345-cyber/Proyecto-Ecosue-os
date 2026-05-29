import { Component } from '@angular/core';

@Component({
  selector: 'app-donaciones-externas',
  standalone: true,
  imports: [],
  templateUrl: './donaciones-externas.html',
  styleUrl: './donaciones-externas.css'
})
export class DonacionesExternasComponent {
  donaciones = [
    {
      nombre: 'María González',
      fecha: '16 Sep 2025',
      email: 'maria.gonzalez@email.com',
      telefono: '310 555 1234',
      tipo: 'Productos de higiene',
      descripcion: 'Jabones, shampoo y cremas',
      estado: 'PENDIENTE'
    },
    {
      nombre: 'Carlos Ruiz',
      fecha: '20 Oct 2025',
      email: 'carlos.ruiz@email.com',
      telefono: '311 444 5678',
      tipo: 'Alimentos',
      descripcion: 'Arroz, pasta y enlatados',
      estado: 'ENTREGADO'
    },
    {
      nombre: 'Laura Pérez',
      fecha: '05 Nov 2025',
      email: 'laura.perez@email.com',
      telefono: '312 333 9876',
      tipo: 'Ropa',
      descripcion: 'Ropa para niños de 3 a 8 años',
      estado: 'PENDIENTE'
    }
  ];
}
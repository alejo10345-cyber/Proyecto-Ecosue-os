import { Component } from '@angular/core';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css'
})
export class InventarioComponent {
  productos = [
    { nombre: 'Jabones', cantidad: 0 },
    { nombre: 'Cremas hidratantes', cantidad: 9 },
    { nombre: 'Cremas dentales', cantidad: 12 },
    { nombre: 'Toallas higiénicas', cantidad: 4 },
    { nombre: 'Shampoo', cantidad: 2 },
    { nombre: 'Pañales', cantidad: 15 },
  ];
}
import { Component } from '@angular/core';

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [],
  templateUrl: './personal.html',
  styleUrl: './personal.css'
})
export class PersonalComponent {
  personal = [
    {
      nombre: 'María Fernanda López Ramírez',
      fecha: '20 Oct 2025',
      email: 'maria.lopez@ejemplo.com',
      telefono: '310 555 5678',
      direccion: 'Carrera 15 #78-23, Medellín',
      cargo: 'Coordinadora Pedagógica'
    },
    {
      nombre: 'Jorge Andrés Suárez',
      fecha: '15 Sep 2025',
      email: 'jorge.suarez@ejemplo.com',
      telefono: '314 777 8899',
      direccion: 'Calle 80 #45-10, Bogotá',
      cargo: 'Psicólogo'
    },
    {
      nombre: 'Sonia Camacho',
      fecha: '01 Ene 2024',
      email: 'sonia.camacho@ejemplo.com',
      telefono: '300 111 2233',
      direccion: 'Calle 10 #5-20, Bogotá',
      cargo: 'Directora'
    }
  ];
}
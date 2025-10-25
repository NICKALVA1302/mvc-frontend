import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { EmpleadoService } from '../../service/empleado';
import { Empleado } from '../../models/Empleado';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-empleado',
  imports: [FormsModule, CommonModule], 
  standalone: true,
  templateUrl: './empleado.html',
  styleUrls: ['./empleado.css'],
})
export class EmpleadoComponent implements OnInit {
  empleado: Empleado[] = [];

  constructor(public empleadoService: EmpleadoService) {}

  ngOnInit(): void {
    this.getEmpleados();
  }

  getEmpleados(): void {
    this.empleadoService.getEmpleados().subscribe({
      next: (res) => {
        this.empleadoService.empleados = res;
      },
      error: (err) => console.error(err),
    });
  }

  addEmpleado(form: NgForm): void {
    this.empleadoService.createEmpleado(form.value).subscribe({
      next: () => {
        this.getEmpleados();
        form.resetForm(); // 👈 corregido: antes era solo `form.reset`
      },
      error: (err) => console.error(err),
    });
  }
}

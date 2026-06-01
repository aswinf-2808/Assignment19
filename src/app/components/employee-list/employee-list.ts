import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EmployeeService } from '../../services/employee';
import { SearchPipe } from '../../pipes/search-pipe';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SearchPipe,
    Highlight
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  employees: any[] = [];

  searchText = '';

  selectedEmployee: any = null;

  editMode = false;

  loading = true;

  constructor(private empService: EmployeeService) {

    console.log('Employee List Component Loaded');

  }

  ngOnInit() {

    console.log('ngOnInit Executed');

    this.loadEmployees();

  }

  loadEmployees() {

    console.log('Loading employees...');

    this.loading = true;

    this.empService.getEmployees().subscribe({

      next: (data) => {

        console.log('Data received:', data);

        this.employees = data;

        this.loading = false;

      },

      error: (err) => {

        console.log('Error:', err);

        this.loading = false;

        alert('JSON Server is not running');

      }

    });

  }

  viewEmployee(emp: any) {

    this.selectedEmployee = { ...emp };

    this.editMode = false;

  }

  editEmployee(emp: any) {

    this.selectedEmployee = { ...emp };

    this.editMode = true;

  }

  updateEmployee() {

    if (
      !this.selectedEmployee.employeeName ||
      !this.selectedEmployee.email ||
      !this.selectedEmployee.phone
    ) {

      alert('Please fill all required fields');

      return;

    }

    if (!/^[0-9]{10}$/.test(this.selectedEmployee.phone)) {

      alert('Phone number must be exactly 10 digits');

      return;

    }

    this.empService.updateEmployee(
      this.selectedEmployee.id,
      this.selectedEmployee
    ).subscribe(() => {

      alert('Employee Updated Successfully');

      this.loadEmployees();

      this.selectedEmployee = null;

    });

  }

  deleteEmployee(id: number) {

    if (confirm('Delete this employee?')) {

      this.empService.deleteEmployee(id).subscribe(() => {

        alert('Employee Deleted Successfully');

        this.loadEmployees();

      });

    }

  }

}
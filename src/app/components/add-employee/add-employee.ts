import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee {

  employee = {
    employeeId: null as any,
    employeeName: '',
    department: '',
    designation: '',
    salary: null as any,
    age: null as any,
    gender: '',
    email: '',
    phone: '',
    profileImage: ''
  };

  designations: any = {
    IT: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer'],
    HR: ['HR Manager', 'Recruiter', 'HR Executive'],
    Finance: ['Accountant', 'Auditor', 'Financial Analyst']
  };

  constructor(private empService: EmployeeService) {}

  addEmployee(form: any) {

    if (form.invalid) {
      alert('Please fix validation errors');
      return;
    }

    this.empService.getEmployees().subscribe((employees: any[]) => {

      const duplicate = employees.find(
        e => e.employeeId == this.employee.employeeId
      );

      if (duplicate) {

        alert('Employee ID already exists');

        return;

      }

      this.empService.addEmployee(this.employee).subscribe(() => {

        alert('Employee Added Successfully');

        form.resetForm();

        location.reload();

      });

    });

  }

}
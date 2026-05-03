import { Component } from '@angular/core';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent {

  employee = {
    empId: '',
    name: '',
    email: '',
    dept: '',
    role: '',
    salary: ''
  };

  constructor(private empService: EmployeeService) {}

  submit() {
    this.empService.addEmployee(this.employee).subscribe(() => {
      alert('Employee Added');
    });
  }
}

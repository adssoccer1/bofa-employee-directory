import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { EmployeeService } from '../../../services/employee.service';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent implements OnInit {
  @Output() searchChanged = new EventEmitter<string>();
  @Output() departmentChanged = new EventEmitter<string>();

  searchForm!: UntypedFormGroup;
  departments: string[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.departments = this.employeeService.getDepartments();
    this.searchForm = new UntypedFormGroup({
      query: new UntypedFormControl(''),
      department: new UntypedFormControl('all')
    });

    this.searchForm.get('query')?.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(query => {
      this.searchChanged.emit(query);
    });

    this.searchForm.get('department')?.valueChanges.subscribe(dept => {
      this.departmentChanged.emit(dept);
    });
  }
}

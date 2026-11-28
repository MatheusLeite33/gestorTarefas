import { Component } from '@angular/core';
import { TaskFilterComponent } from '../task-filter/task-filter.component';

@Component({
  imports: [TaskFilterComponent],
  selector: 'app-task-list',
  styleUrl: './task-list.component.scss',
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {}

import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-task-filter',
  styleUrl: './task-filter.component.scss',
  templateUrl: './task-filter.component.html',
})
export class TaskFilterComponent {

  filter: string = '';

  @Output() taskFilter = new EventEmitter<string>();

  filterTask() {
    this.taskFilter.emit(this.filter);
 
  }

}

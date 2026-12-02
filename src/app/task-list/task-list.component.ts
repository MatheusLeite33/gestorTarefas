import { Component, inject } from '@angular/core';
import { TaskFilterComponent } from '../task-filter/task-filter.component';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  imports: [TaskFilterComponent, CommonModule, FormsModule, RouterModule],
  selector: 'app-task-list',
  styleUrl: './task-list.component.scss',
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {

  private taskService = inject(TaskService);
  //cria uma propriedade privada taskService do tipo TaskService e injeta a dependência do serviço TaskService

  tasks: Array<Task> = [];
  //cria uma propriedade pública tasks do tipo Array<Task> e inicializa com um array vazio

  newTask = new Task();

  ngOnInit() {
    this.tasks = this.taskService.getTasks();
  }
  //chama o método getTasks() do serviço TaskService e atribui o resultado à propriedade tasks

  addTask() {

    this.taskService.addTask(this.newTask);
    //chama o método addTask() do serviço TaskService e passa a nova tarefa como parâmetro

    this.newTask = new Task();
    //cria uma nova instância de Task e atribui à propriedade newTask 


  }

  removeTask(task: Task) {
    this.taskService.removeTask(task);
    //chama o método removeTask() do serviço TaskService e passa a tarefa a ser removida como parâmetro
  }

  updateTask() {
    this.taskService.updateTask();
    //chama o método updateTasks() do serviço TaskService para atualizar a lista de tarefas
  }

  filterTasks(filter: string) {
    if(filter !== '') {
      this.tasks = this.tasks.filter(c => c.name.includes(filter));
      //filtra a lista de tarefas pelo nome da tarefa e atribui o resultado à propriedade tasks
    }
    else {
      this.tasks = this.taskService.getTasks();
      //se o filtro estiver vazio, chama o método getTasks() do serviço TaskService e atribui o resultado à propriedade tasks 
    }
  }

}

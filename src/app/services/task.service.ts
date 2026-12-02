import { Service } from '@angular/core';
import { Task } from '../models/task';

@Service()
export class TaskService {

private tasks: Array<Task> = [];

getTasks(): Array<Task> {
    //retorna a lista de tarefas do array de tarefas

    this.tasks = this.getFromLocalStorage();
    //atualiza a lista de tarefas no array de tarefas com os dados do localStorage do navegador

    return this.tasks;
    //retorna a lista de tarefas do array de tarefas

}

getById(id: number): Task | undefined {
    const task = this.tasks.find(c => c.id === id);
    return task;
}

addTask(task: Task): void {
//adiciona uma nova tarefa ao array de tarefas

    task.id = this.tasks.length + 1;
    //atribui um id à nova tarefa com base no tamanho do array de tarefas

    this.tasks.push(task);
    //atualiza a lista de tarefas no localStorage do navegador

    this.saveToLocalStorage();
    //atualiza a lista de tarefas no array de tarefas

}

updateTask() {
    //atualiza a lista de tarefas no array de tarefas
    this.saveToLocalStorage();
    //atualiza a lista de tarefas no localStorage do navegador

}
    removeTask(task: Task) {
        const index = this.tasks.indexOf(task);
        if (index !== -1) {
            //achou o índice do objeto no array, então remove o objeto do array
            this.tasks.splice(index, 1);

            this.saveToLocalStorage();
            //atualiza a lista de tarefas no localStorage do navegador
        }

        
    }

    private saveToLocalStorage() {
        const tasksJson = JSON.stringify(this.tasks); 
        //converte o array de tarefas em uma string JSON

        localStorage.setItem('tasks', tasksJson);
        //salva a string JSON no localStorage do navegador com a chave 'tasks'
    }

    private getFromLocalStorage(): Array<Task> {
        const tasksJson = localStorage.getItem('tasks');
        //recupera a string JSON do localStorage do navegador com a chave 'tasks'

        if (!tasksJson) {
            //não há tarefas salvas no localStorage, então retorna um array vazio
            return new Array<Task>();
    }

    return JSON.parse(tasksJson);

}

}
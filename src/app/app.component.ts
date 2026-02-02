import { Component } from '@angular/core';
import { TodoInputComponent } from './todo-input/todo-input.component';
import { TodoListComponent } from './todo-list/todo-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoInputComponent, TodoListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  todos: { text: string; completed: boolean }[] = [];

  addTodo(todo: string) {
    if (todo.trim()) {
      this.todos.push({ text: todo, completed: false });
    }
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }
}

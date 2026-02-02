import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {

  @Input() todos: { text: string; completed: boolean }[] = [];
  @Output() deleteTodo = new EventEmitter<number>();

  toggle(todo: any) {
    todo.completed = !todo.completed;
  }

  remove(index: number) {
    this.deleteTodo.emit(index);
  }
}

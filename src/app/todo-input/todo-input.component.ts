import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-input.component.html',
  styleUrl: './todo-input.component.css'
})
export class TodoInputComponent {

  task = '';

  @Output() addTodo = new EventEmitter<string>();

  add() {
    this.addTodo.emit(this.task);
    this.task = '';
  }
}

import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { TodoService } from '../../services/todo.service';
import { TodoItem } from '../todo-item/todo-item';

@Component({
  selector: 'app-todo-list',
  imports: [AsyncPipe, TodoItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  private readonly todoService = inject(TodoService);
  readonly filteredTodos$ = this.todoService.filteredTodos$;
}

import { Component, ElementRef, ViewChild, AfterViewInit, inject } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { isValidTodoTitle } from '../../utils/validators';

@Component({
  selector: 'app-todo-header',
  templateUrl: './todo-header.html',
  styleUrl: './todo-header.css',
})
export class TodoHeader implements AfterViewInit {
  private readonly todoService = inject(TodoService);
  @ViewChild('newTodoInput') newTodoInput!: ElementRef<HTMLInputElement>;

  newTodoTitle = '';

  ngAfterViewInit(): void {
    this.newTodoInput.nativeElement.focus();
  }

  createTodo(): void {
    if (!isValidTodoTitle(this.newTodoTitle)) return;
    this.todoService.createTodo(this.newTodoTitle);
    this.newTodoTitle = '';
  }
}

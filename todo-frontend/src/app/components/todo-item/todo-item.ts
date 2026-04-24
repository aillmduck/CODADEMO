import { Component, Input, ElementRef, ViewChild, inject } from '@angular/core';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { isValidTodoTitle } from '../../utils/validators';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
  host: {
    '[class.completed]': 'todo.completed',
    '[class.editing]': 'isEditing',
  },
})
export class TodoItem {
  private readonly todoService = inject(TodoService);
  @Input({ required: true }) todo!: Todo;
  @ViewChild('editInput') editInput?: ElementRef<HTMLInputElement>;

  isEditing = false;
  editText = '';

  toggleTodo(): void {
    this.todoService.toggleTodo(this.todo.id);
  }

  deleteTodo(): void {
    this.todoService.deleteTodo(this.todo.id);
  }

  startEdit(): void {
    this.isEditing = true;
    this.editText = this.todo.title;
    setTimeout(() => this.editInput?.nativeElement.focus(), 0);
  }

  saveEdit(): void {
    if (!this.isEditing) return;

    const trimmed = this.editText.trim();

    if (!trimmed) {
      this.todoService.deleteTodo(this.todo.id);
      this.isEditing = false;
      return;
    }

    if (trimmed === this.todo.title) {
      this.isEditing = false;
      return;
    }

    if (!isValidTodoTitle(trimmed)) {
      this.cancelEdit();
      return;
    }

    this.todoService.updateTodo(this.todo.id, { title: trimmed }).subscribe({
      next: () => (this.isEditing = false),
      error: () => this.cancelEdit(),
    });
  }

  cancelEdit(): void {
    this.editText = this.todo.title;
    this.isEditing = false;
  }
}

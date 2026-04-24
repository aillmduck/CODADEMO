import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { TodoService } from '../../services/todo.service';
import { TodoFilter } from '../../models/todo.model';

@Component({
  selector: 'app-todo-footer',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './todo-footer.html',
  styleUrl: './todo-footer.css',
})
export class TodoFooter implements OnInit, OnDestroy {
  private readonly todoService = inject(TodoService);
  private filterSub?: Subscription;

  readonly activeTodoCount$ = this.todoService.activeTodoCount$;
  readonly completedTodoCount$ = this.todoService.completedTodoCount$;
  currentFilter = TodoFilter.ALL;

  ngOnInit(): void {
    this.filterSub = this.todoService.filter$.subscribe((f) => (this.currentFilter = f));
  }

  ngOnDestroy(): void {
    this.filterSub?.unsubscribe();
  }

  clearCompleted(): void {
    this.todoService.clearCompleted();
  }
}

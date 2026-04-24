import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { TodoService } from '../../services/todo.service';
import { TodoFilter } from '../../models/todo.model';
import { TodoHeader } from '../todo-header/todo-header';
import { TodoList } from '../todo-list/todo-list';
import { TodoFooter } from '../todo-footer/todo-footer';

@Component({
  selector: 'app-todo-app',
  imports: [AsyncPipe, TodoHeader, TodoList, TodoFooter],
  templateUrl: './todo-app.html',
  styleUrl: './todo-app.css',
})
export class TodoApp implements OnInit, OnDestroy {
  private readonly todoService = inject(TodoService);
  private readonly route = inject(ActivatedRoute);
  private routeSub?: Subscription;

  readonly hasTodos$ = this.todoService.hasTodos$;
  readonly allCompleted$ = this.todoService.allCompleted$;

  ngOnInit(): void {
    this.routeSub = this.route.url.subscribe((segments) => {
      const path = segments[0]?.path ?? 'all';
      const filter = Object.values(TodoFilter).includes(path as TodoFilter)
        ? (path as TodoFilter)
        : TodoFilter.ALL;
      this.todoService.setFilter(filter);
    });
    this.todoService.loadTodos();
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }

  toggleAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.todoService.toggleAll(checked);
  }
}

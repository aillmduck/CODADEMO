import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, combineLatest, map, catchError, of, tap } from 'rxjs';
import { Todo, CreateTodoRequest, UpdateTodoRequest, ToggleAllRequest, TodoFilter } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly apiUrl = '/api/todos';

  private readonly todosSubject = new BehaviorSubject<Todo[]>([]);
  private readonly filterSubject = new BehaviorSubject<TodoFilter>(TodoFilter.ALL);

  readonly todos$ = this.todosSubject.asObservable();
  readonly filter$ = this.filterSubject.asObservable();

  readonly filteredTodos$: Observable<Todo[]> = combineLatest([this.todos$, this.filter$]).pipe(
    map(([todos, filter]) => {
      const filtered = this.applyFilter(todos, filter);
      return this.sortAlphabetically(filtered);
    }),
  );

  readonly activeTodoCount$: Observable<number> = this.todos$.pipe(
    map((todos) => todos.filter((t) => !t.completed).length),
  );

  readonly completedTodoCount$: Observable<number> = this.todos$.pipe(
    map((todos) => todos.filter((t) => t.completed).length),
  );

  readonly hasTodos$: Observable<boolean> = this.todos$.pipe(map((todos) => todos.length > 0));

  readonly allCompleted$: Observable<boolean> = this.todos$.pipe(
    map((todos) => todos.length > 0 && todos.every((t) => t.completed)),
  );

  constructor(private readonly http: HttpClient) {}

  setFilter(filter: TodoFilter): void {
    this.filterSubject.next(filter);
  }

  loadTodos(): void {
    this.http.get<Todo[]>(this.apiUrl).subscribe((todos) => this.todosSubject.next(todos));
  }

  createTodo(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;

    const request: CreateTodoRequest = { title: trimmed };
    this.http.post<Todo>(this.apiUrl, request).subscribe((todo) => {
      this.todosSubject.next([...this.todosSubject.value, todo]);
    });
  }

  updateTodo(id: number, request: UpdateTodoRequest): Observable<Todo> {
    const previous = [...this.todosSubject.value];

    this.todosSubject.next(
      this.todosSubject.value.map((t) => (t.id === id ? { ...t, ...request } : t)),
    );

    return this.http.put<Todo>(`${this.apiUrl}/${id}`, request).pipe(
      tap((updated) => {
        this.todosSubject.next(this.todosSubject.value.map((t) => (t.id === id ? updated : t)));
      }),
      catchError((err) => {
        this.todosSubject.next(previous);
        throw err;
      }),
    );
  }

  toggleTodo(id: number): void {
    const previous = [...this.todosSubject.value];

    this.todosSubject.next(
      this.todosSubject.value.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );

    this.http
      .put<Todo>(`${this.apiUrl}/${id}/toggle`, {})
      .pipe(
        catchError(() => {
          this.todosSubject.next(previous);
          return of(null);
        }),
      )
      .subscribe();
  }

  toggleAll(completed: boolean): void {
    const previous = [...this.todosSubject.value];

    this.todosSubject.next(this.todosSubject.value.map((t) => ({ ...t, completed })));

    const request: ToggleAllRequest = { completed };
    this.http
      .put<Todo[]>(`${this.apiUrl}/toggle-all`, request)
      .pipe(
        catchError(() => {
          this.todosSubject.next(previous);
          return of(null);
        }),
      )
      .subscribe();
  }

  deleteTodo(id: number): void {
    const previous = [...this.todosSubject.value];

    this.todosSubject.next(this.todosSubject.value.filter((t) => t.id !== id));

    this.http
      .delete(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(() => {
          this.todosSubject.next(previous);
          return of(null);
        }),
      )
      .subscribe();
  }

  clearCompleted(): void {
    const previous = [...this.todosSubject.value];

    this.todosSubject.next(this.todosSubject.value.filter((t) => !t.completed));

    this.http
      .delete(`${this.apiUrl}/completed`)
      .pipe(
        catchError(() => {
          this.todosSubject.next(previous);
          return of(null);
        }),
      )
      .subscribe();
  }

  private applyFilter(todos: Todo[], filter: TodoFilter): Todo[] {
    switch (filter) {
      case TodoFilter.ACTIVE:
        return todos.filter((t) => !t.completed);
      case TodoFilter.COMPLETED:
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }

  private sortAlphabetically(todos: Todo[]): Todo[] {
    return [...todos].sort((a, b) =>
      a.title.localeCompare(b.title, 'de-DE', { numeric: true, sensitivity: 'base' }),
    );
  }
}

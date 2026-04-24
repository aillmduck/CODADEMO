import { Routes } from '@angular/router';
import { TodoApp } from './components/todo-app/todo-app';

export const routes: Routes = [
  { path: '', redirectTo: 'all', pathMatch: 'full' },
  { path: 'all', component: TodoApp },
  { path: 'active', component: TodoApp },
  { path: 'completed', component: TodoApp },
  { path: '**', redirectTo: 'all' },
];

import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', redirectTo: 'tasks', pathMatch: 'full' },
	{
		path: 'tasks',
		loadComponent: () => import('./tasks/task-list.component').then((m) => m.TaskListComponent),
	},
	{
		path: 'tasks/new',
		loadComponent: () => import('./tasks/task-form.component').then((m) => m.TaskFormComponent),
	},
	{
		path: 'tasks/:id',
		loadComponent: () => import('./tasks/task-detail.component').then((m) => m.TaskDetailComponent),
	},
	{
		path: 'tasks/:id/edit',
		loadComponent: () => import('./tasks/task-form.component').then((m) => m.TaskFormComponent),
	},
];

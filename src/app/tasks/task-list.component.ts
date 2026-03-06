import { Component, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { TasksService } from './tasks.service';
import { TaskEntity } from './task.model';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit, OnDestroy {
  private service = inject(TasksService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  search = '';
  statusFilter = '';
  tasks: TaskEntity[] = [];
  filteredTasks: TaskEntity[] = [];
  error = '';
  loading = false;

  ngOnInit(): void {
    this.load();
    // Subscribe to refresh events
    this.service.refresh$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.load();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  load() {
    this.error = '';
    this.loading = true;
    this.cdr.markForCheck();
    this.service.getAll(this.search || undefined)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (t) => {
          console.log('Tasks loaded:', t);
          this.tasks = t || [];
          this.applyFilters();
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error loading tasks:', err);
          this.error = 'Failed to load tasks';
          this.loading = false;
          this.cdr.markForCheck();
        }
      });
  }

  applyFilters() {
    this.filteredTasks = this.tasks.filter(task => {
      const matchesSearch = !this.search ||
        task.taskTitle?.toLowerCase().includes(this.search.toLowerCase()) ||
        task.taskDescription?.toLowerCase().includes(this.search.toLowerCase()) ||
        task.createdBy_Name?.toLowerCase().includes(this.search.toLowerCase());

      const matchesStatus = !this.statusFilter || task.taskStatus === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  clearSearch() {
    this.search = '';
    this.statusFilter = '';
    this.applyFilters();
  }

  getTaskCountByStatus(status: string): number {
    return this.tasks.filter(task => task.taskStatus === status).length;
  }

  create() {
    this.router.navigate(['tasks/new']);
  }

  view(id?: number) {
    if (!id) return;
    this.router.navigate(['tasks', id]);
  }

  edit(id?: number) {
    if (!id) return;
    this.router.navigate(['tasks', id, 'edit']);
  }

  deleteItem(id?: number) {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this task? This action cannot be undone.')) return;
    this.service.delete(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.service.notifyRefresh();
          this.load();
        },
        error: (err) => {
          console.error('Error deleting task:', err);
          this.error = 'Failed to delete task';
          this.cdr.markForCheck();
        }
      });
  }

  getStatusClass(status?: string): string {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'status-completed';
      case 'in progress':
        return 'status-in-progress';
      case 'pending':
        return 'status-pending';
      case 'on hold':
        return 'status-on-hold';
      default:
        return 'status-default';
    }
  }

  isOverdue(dueDate?: string): boolean {
    if (!dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDueDate = new Date(dueDate);
    taskDueDate.setHours(0, 0, 0, 0);
    return taskDueDate < today;
  }

  trackByTaskId(index: number, task: TaskEntity): number {
    return task.taskId || index;
  }
}

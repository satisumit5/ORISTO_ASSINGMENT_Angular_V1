import { Component, OnInit, inject, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { TasksService } from './tasks.service';
import { TaskEntity } from './task.model';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'task-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.css']
})
export class TaskDetailComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(TasksService);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  task?: TaskEntity;
  error = '';
  loading = true;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Task Detail - ID from route:', id);
    if (id) {
      this.service.getById(+id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            console.log('API Response received:', response);
            // Handle wrapped response if needed
            this.task = response;
            this.loading = false;
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error('API Error:', err);
            this.error = 'Error loading task. Check browser console for details.';
            this.loading = false;
            this.cdr.markForCheck();
          },
          complete: () => {
            console.log('API call completed');
          }
        });
    } else {
      this.error = 'No task ID provided';
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  edit() {
    if (!this.task?.taskId) return;
    this.router.navigate(['tasks', this.task.taskId, 'edit']);
  }

  back() {
    this.router.navigate(['tasks']);
  }

  delete() {
    if (!this.task?.taskId) return;
    if (!confirm('Delete task?')) return;
    this.service.delete(this.task.taskId).subscribe({
      next: () => this.router.navigate(['tasks']),
      error: (err) => {
        this.error = 'Failed to delete task';
        console.error(err);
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
}

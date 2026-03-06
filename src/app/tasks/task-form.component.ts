import { Component, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TasksService } from './tasks.service';
import { TaskEntity } from './task.model';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './task-form.component.html',
    styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(TasksService);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  model: TaskEntity = {
    taskTitle: '',
    taskDescription: '',
    taskStatus: 'Pending',
    taskRemarks: '',
    createdBy_Name: 'Sumit Sati',
    createdBy_Id: '',
    lastUpdatedBy_Name: 'Sumit Sati',
    lastUpdatedBy_Id: '',
  } as TaskEntity;
  isEdit = false;
  error = '';
  loading = false;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.service.getById(+id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (t) => {
            console.log('Task loaded for edit:', t);
            this.model = t;
            // Convert ISO date string to date-only format (yyyy-MM-dd)
            if (this.model.taskDueDate) {
              this.model.taskDueDate = this.model.taskDueDate.substring(0, 10);
            }
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error('Error loading task:', err);
            this.error = 'Failed to load task';
            this.cdr.markForCheck();
          }
        });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  isValid(): boolean {
    return !!(this.model.taskTitle && this.model.taskTitle.trim());
  }

  save() {
    this.error = '';
    if (!this.isValid()) {
      this.error = 'Task title is required';
      return;
    }

    this.loading = true;
    this.cdr.markForCheck();
    
    console.log('Saving task with payload:', this.model);
    
    if (this.isEdit && this.model.taskId) {
      this.service.update(this.model.taskId, this.model)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            console.log('Task updated successfully');
            this.service.notifyRefresh();
            this.router.navigate(['tasks']);
          },
          error: (err) => {
            console.error('Error updating task:', err);
            this.loading = false;
            this.error = err?.error?.message || 'Error updating task';
            this.cdr.markForCheck();
          }
        });
    } else {
      this.service.create(this.model)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (res) => {
            console.log('Task created successfully:', res);
            this.service.notifyRefresh();
            this.router.navigate(['tasks']);
          },
          error: (err) => {
            console.error('Error creating task:', err);
            this.loading = false;
            this.error = err?.error?.message || 'Error creating task';
            this.cdr.markForCheck();
          }
        });
    }
  }

  cancel() {
    this.router.navigate(['tasks']);
  }
}

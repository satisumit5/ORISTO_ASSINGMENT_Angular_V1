import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { TaskEntity } from './task.model';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private http = inject(HttpClient);
  private base = '/api/Tasks';
  
  // Subject to notify when data has been modified
  private refreshSubject = new Subject<void>();
  public refresh$ = this.refreshSubject.asObservable();

  getAll(searchTerm?: string): Observable<TaskEntity[]> {
    let params: HttpParams | undefined;
    if (searchTerm) {
      params = new HttpParams().set('searchTerm', searchTerm);
    }
    return this.http.get<TaskEntity[]>(this.base, { params });
  }

  getById(id: number) {
    return this.http.get<TaskEntity>(`${this.base}/${id}`);
  }

  create(task: TaskEntity) {
    const payload = this.preparePayload(task);
    return this.http.post<TaskEntity>(this.base, payload);
  }

  update(id: number, task: TaskEntity) {
    const payload = this.preparePayload(task);
    return this.http.put<void>(`${this.base}/${id}`, payload);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  notifyRefresh() {
    this.refreshSubject.next();
  }

  private preparePayload(task: TaskEntity): any {
    // Send all fields including createdBy and lastUpdatedBy information
    return {
      taskTitle: task.taskTitle || '',
      taskDescription: task.taskDescription || '',
      taskDueDate: task.taskDueDate || null,
      taskStatus: task.taskStatus || 'Pending',
      taskRemarks: task.taskRemarks || '',
      createdBy_Name: task.createdBy_Name || 'Sumit Sati',
      createdBy_Id: task.createdBy_Id || '',
      lastUpdatedBy_Name: task.lastUpdatedBy_Name || 'Sumit Sati',
      lastUpdatedBy_Id: task.lastUpdatedBy_Id || ''
    };
  }
}


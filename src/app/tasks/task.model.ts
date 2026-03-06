export interface TaskEntity {
  taskId?: number;
  taskTitle: string;
  taskDescription?: string | null;
  taskDueDate?: string | null; // ISO string
  taskStatus?: string; // e.g. Pending, Completed
  taskRemarks?: string | null;
  createdOn?: string | null;
  lastUpdatedOn?: string | null;
  createdBy_Name?: string | null;
  createdBy_Id?: string | null;
  lastUpdatedBy_Name?: string | null;
  lastUpdatedBy_Id?: string | null;
}

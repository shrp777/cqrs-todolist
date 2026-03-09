import { TaskStatus } from "@domain/types/TaskStatus";

export interface TaskView {
  id: string;
  title: string;
  content: string | null;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

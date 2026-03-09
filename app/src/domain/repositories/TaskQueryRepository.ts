export interface TaskView {
  id: string;
  title: string;
  content: string | null;
  status: "PENDING" | "COMPLETED";
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface TaskQueryRepository {
  findById(id: string): Promise<TaskView | null>;
  findAll(): Promise<TaskView[]>;
}

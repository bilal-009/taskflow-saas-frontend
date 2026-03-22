// ─── User Types ──────────────────────────────────────────────────────────────

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
  taskCount?: number;
  completedCount?: number;
}

// ─── Task Types ──────────────────────────────────────────────────────────────

export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  labels: string[];
  dueDate?: string;
  assignedTo?: { _id: string; name: string; email: string } | null;
  createdBy: { _id: string; name: string; email: string };
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  labels?: string[];
  dueDate?: string;
  assignedTo?: string;
}

export interface UpdateTaskInput extends Partial<CreateTaskInput> {}

// ─── Pagination ──────────────────────────────────────────────────────────────

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: Pagination;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// ─── Dashboard Stats ─────────────────────────────────────────────────────────

export interface DashboardStats {
  overview: {
    totalUsers: number;
    totalTasks: number;
    completionRate: number;
    newTasksThisWeek: number;
    newUsersThisMonth: number;
  };
  tasksByStatus: {
    pending: number;
    'in-progress': number;
    completed: number;
  };
  tasksByPriority: {
    low: number;
    medium: number;
    high: number;
  };
  recentUsers: User[];
  chartData: Array<{
    _id: string;
    count: number;
    completed: number;
  }>;
}

// ─── Query Params ────────────────────────────────────────────────────────────

export interface TaskQueryParams {
  status?: TaskStatus;
  priority?: TaskPriority;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export interface UserQueryParams {
  search?: string;
  role?: 'admin' | 'user';
  page?: number;
  limit?: number;
}

// ===== User Types =====
export type Role = 'ADMIN' | 'MEMBER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

// ===== Auth Types =====
export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

// ===== Project Types =====
export interface Project {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: Pick<User, 'id' | 'name' | 'email'>;
  createdById: string;
  tasks: TaskSummary[];
  taskCount: number;
  completedCount: number;
  progress: number;
}

export interface CreateProjectPayload {
  title: string;
  description?: string;
}

// ===== Task Types =====
export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface TaskSummary {
  id: string;
  status: TaskStatus;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: Priority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  assignedTo: Pick<User, 'id' | 'name' | 'email'> | null;
  assignedToId: string | null;
  project: Pick<Project, 'id' | 'title'>;
  projectId: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: string;
  assignedToId?: string;
  projectId: string;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: string;
  assignedToId?: string;
  projectId?: string;
}

// ===== Member Types =====
export interface Member extends User {
  taskCount: number;
  completedCount: number;
  assignedTasks?: Task[];
}

// ===== API Response =====
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

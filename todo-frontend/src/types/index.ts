// Task Status Enum
export enum TaskStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED'
}

// Task Interface
export interface Task {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string | null;
}

// GraphQL Response Types
export interface TasksResponse {
  tasks: Task[];
}

export interface CreateTaskResponse {
  createTask: Task;
}

export interface UpdateTaskResponse {
  updateTask: Task;
}

export interface UpdateTaskStatusResponse {
  updateTaskStatus: Task;
}

export interface DeleteTaskResponse {
  deleteTask: boolean;
}

// GraphQL Variables Types
export interface CreateTaskVariables {
  title: string;
  description?: string | null;
}

export interface UpdateTaskVariables {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
}

export interface UpdateTaskStatusVariables {
  id: string;
  status: TaskStatus;
}

export interface DeleteTaskVariables {
  id: string;
}

// Component Props Types
export interface TodoFormProps {
  onCreateTask: (title: string, description?: string) => void;
  isDisabled?: boolean;
}

export interface TodoListProps {
  tasks: Task[];
  onToggleTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  isDisabled?: boolean;
}

export interface EditTodoModalProps {
  task: Task;
  onClose: () => void;
  onUpdateTask: (id: string, title: string, description: string, status: TaskStatus) => void;
}

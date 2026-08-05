import api from './api';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface TaskDto {
  id: number;
  title: string;
  completed: boolean;
  priority: TaskPriority;
  difficulty: number;
  progress: number;
  description: string | null;
  subtasks: Subtask[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  priority?: TaskPriority;
  difficulty?: number;
  description?: string;
  subtasks?: Subtask[];
}

export interface UpdateTaskInput extends Partial<CreateTaskInput> {
  completed?: boolean;
  progress?: number;
}

export const tasksApi = {
  getAll: async (): Promise<TaskDto[]> => {
    const { data } = await api.get<TaskDto[]>('/tasks');
    return data;
  },

  create: async (input: CreateTaskInput): Promise<TaskDto> => {
    const { data } = await api.post<TaskDto>('/tasks', input);
    return data;
  },

  update: async (id: number, patch: UpdateTaskInput): Promise<TaskDto> => {
    const { data } = await api.put<TaskDto>(`/tasks/${id}`, patch);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};

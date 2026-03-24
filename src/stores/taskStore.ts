import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';
import type { Task, TaskStatus } from '@/types';
import { INITIAL_TASKS } from '@/lib/constants';

interface TaskState {
  tasks: Task[];
  selectedTask: Task | null;
  
  // Actions
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  selectTask: (task: Task | null) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  updateTaskProgress: (id: string, progress: number) => void;
  assignTask: (taskId: string, agentId: string) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    immer((set) => ({
      tasks: INITIAL_TASKS,
      selectedTask: null,
      
      setTasks: (tasks) => set({ tasks }),
      
      addTask: (task) =>
        set((state) => {
          state.tasks.push(task);
        }),
      
      updateTask: (id, updates) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === id);
          if (task) {
            Object.assign(task, updates);
            task.updatedAt = new Date();
          }
        }),
      
      deleteTask: (id) =>
        set((state) => {
          const index = state.tasks.findIndex((t) => t.id === id);
          if (index !== -1) {
            state.tasks.splice(index, 1);
          }
        }),
      
      selectTask: (task) => set({ selectedTask: task }),
      
      updateTaskStatus: (id, status) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === id);
          if (task) {
            task.status = status;
            task.updatedAt = new Date();
            if (status === 'completed') {
              task.completedAt = new Date();
              task.progress = 100;
            }
          }
        }),
      
      updateTaskProgress: (id, progress) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === id);
          if (task) {
            task.progress = Math.min(100, Math.max(0, progress));
            task.updatedAt = new Date();
          }
        }),
      
      assignTask: (taskId, agentId) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === taskId);
          if (task) {
            task.assignedTo = agentId;
            task.status = 'in_progress';
            task.updatedAt = new Date();
          }
        }),
    })),
    {
      name: 'task-storage',
      partialize: (state) => ({ tasks: state.tasks }),
    }
  )
);

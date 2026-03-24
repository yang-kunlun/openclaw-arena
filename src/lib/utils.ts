import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${mins}m`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    idle: '#10b981',
    working: '#f59e0b',
    busy: '#f43f5e',
    offline: '#5c5c6e',
    pending: '#9090a0',
    in_progress: '#6366f1',
    completed: '#10b981',
    failed: '#f43f5e',
    low: '#10b981',
    medium: '#f59e0b',
    high: '#f43f5e',
  };
  return colors[status] || '#9090a0';
}

export function getRoleColor(role: string): string {
  const colors: Record<string, string> = {
    commander: '#f59e0b',
    planner: '#06b6d4',
    researcher: '#8b5cf6',
    coder: '#10b981',
    designer: '#f97316',
    executor: '#f43f5e',
  };
  return colors[role] || '#6366f1';
}

export function getRoleName(role: string): string {
  const names: Record<string, string> = {
    commander: '指挥官',
    planner: '规划师',
    researcher: '研究员',
    coder: '工程师',
    designer: '设计师',
    executor: '执行者',
  };
  return names[role] || role;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function lerp(start: number, end: number, t: number): number {
  return start * (1 - t) + end * t;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Random generators for demo data
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function randomBool(probability = 0.5): boolean {
  return Math.random() < probability;
}

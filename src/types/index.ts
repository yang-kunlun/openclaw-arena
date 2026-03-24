// Agent Types
export type AgentRole = 'commander' | 'planner' | 'researcher' | 'coder' | 'designer' | 'executor';
export type AgentStatus = 'idle' | 'working' | 'busy' | 'offline';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  roleName: string;
  level: number;
  experience: number;
  maxExperience: number;
  status: AgentStatus;
  themeColor: string;
  avatarUrl: string;
  position: [number, number, number];
  phase: number;
  stats: AgentStats;
  currentTask?: Task;
  skills: Skill[];
}

export interface AgentStats {
  tasksCompleted: number;
  successRate: number;
  avgResponseTime: number;
  efficiency: number;
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  icon: string;
}

// Task Types
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'failed';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedTo?: string;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  estimatedTime?: number;
  tags: string[];
}

// Log Types
export type LogType = 'info' | 'success' | 'warning' | 'error';

export interface LogEntry {
  id: string;
  timestamp: Date;
  agentId?: string;
  agentName?: string;
  type: LogType;
  message: string;
  taskId?: string;
}

// UI Types
export type ViewMode = 'arena' | 'dashboard' | 'tasks' | 'logs' | 'chat';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

// Game Types
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  progress: number;
  maxProgress: number;
}

export interface GameState {
  totalTasksCompleted: number;
  totalExperienceEarned: number;
  achievements: Achievement[];
  streakDays: number;
  lastActiveAt: Date;
}

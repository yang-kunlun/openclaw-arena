import { useState } from 'react';
import { useTaskStore } from '@/stores/taskStore';
import { useAgentStore } from '@/stores/agentStore';
import { 
  Plus, 
  Filter, 
  Search,
  Calendar,
  Clock,
  User,
  MoreHorizontal
} from 'lucide-react';
import { formatDuration } from '@/lib/utils';
import type { TaskStatus, TaskPriority } from '@/types';

const columns: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'pending', title: '待处理', color: '#9090a0' },
  { id: 'in_progress', title: '进行中', color: '#6366f1' },
  { id: 'completed', title: '已完成', color: '#10b981' },
  { id: 'failed', title: '失败', color: '#f43f5e' },
];

const priorityColors: Record<TaskPriority, string> = {
  high: '#f43f5e',
  medium: '#f59e0b',
  low: '#10b981',
};

export function TasksView() {
  const tasks = useTaskStore((state) => state.tasks);
  const agents = useAgentStore((state) => state.agents);
  const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);
  // assignTask is available in store but not currently used in this view
  // const assignTask = useTaskStore((state) => state.assignTask);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<TaskPriority | 'all'>('all');
  
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });
  
  const getTasksByStatus = (status: TaskStatus) => 
    filteredTasks.filter((t) => t.status === status);
  
  const getAgentById = (id?: string) => agents.find((a) => a.id === id);
  
  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };
  
  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      updateTaskStatus(taskId, status);
    }
  };
  
  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">任务看板</h1>
          <p className="text-sm text-text-muted">管理和追踪所有任务进度</p>
        </div>
        <button className="btn btn-primary">
          <Plus className="w-4 h-4" />
          新建任务
        </button>
      </div>
      
      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-2 bg-bg-tertiary border border-white/5 rounded-lg px-3 py-2 flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="搜索任务..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-muted flex-1"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted" />
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as TaskPriority | 'all')}
            className="bg-bg-tertiary border border-white/5 rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-primary/50"
          >
            <option value="all">所有优先级</option>
            <option value="high">高优先级</option>
            <option value="medium">中优先级</option>
            <option value="low">低优先级</option>
          </select>
        </div>
      </div>
      
      {/* Kanban board */}
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 h-full min-w-max">
          {columns.map((column) => {
            const columnTasks = getTasksByStatus(column.id);
            
            return (
              <div
                key={column.id}
                className="w-80 flex flex-col"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                {/* Column header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: column.color }}
                    />
                    <span className="font-semibold">{column.title}</span>
                    <span className="text-xs text-text-muted bg-bg-tertiary px-2 py-0.5 rounded-full">
                      {columnTasks.length}
                    </span>
                  </div>
                  <button className="text-text-muted hover:text-text-primary">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Task cards */}
                <div className="flex-1 space-y-3 overflow-y-auto">
                  {columnTasks.map((task) => {
                    const agent = getAgentById(task.assignedTo);
                    
                    return (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        className="bg-bg-tertiary rounded-lg p-4 cursor-move hover:bg-bg-elevated transition-colors group"
                      >
                        {/* Priority badge */}
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="text-xs font-medium px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: `${priorityColors[task.priority]}20`,
                              color: priorityColors[task.priority],
                            }}
                          >
                            {task.priority === 'high' && '高'}
                            {task.priority === 'medium' && '中'}
                            {task.priority === 'low' && '低'}
                          </span>
                          <button className="opacity-0 group-hover:opacity-100 text-text-muted hover:text-text-primary transition-opacity">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {/* Title */}
                        <h4 className="font-medium text-sm mb-1">{task.title}</h4>
                        <p className="text-xs text-text-secondary line-clamp-2 mb-3">
                          {task.description}
                        </p>
                        
                        {/* Progress */}
                        {column.id === 'in_progress' && (
                          <div className="mb-3">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-text-muted">进度</span>
                              <span className="font-mono">{task.progress}%</span>
                            </div>
                            <div className="h-1 bg-bg-elevated rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-accent-primary transition-all"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                        
                        {/* Footer */}
                        <div className="flex items-center justify-between text-xs text-text-muted">
                          <div className="flex items-center gap-3">
                            {task.estimatedTime && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatDuration(task.estimatedTime)}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(task.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          
                          {agent ? (
                            <div 
                              className="w-6 h-6 rounded overflow-hidden"
                              style={{ boxShadow: `0 0 4px ${agent.themeColor}` }}
                            >
                              <img
                                src={agent.avatarUrl}
                                alt={agent.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${agent.id}`;
                                }}
                              />
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded bg-bg-elevated flex items-center justify-center">
                              <User className="w-3 h-3" />
                            </div>
                          )}
                        </div>
                        
                        {/* Tags */}
                        {task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-white/5">
                            {task.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded bg-bg-elevated text-text-secondary"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

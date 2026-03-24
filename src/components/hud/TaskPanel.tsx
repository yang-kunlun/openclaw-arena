import { useState } from 'react';
import { useTaskStore } from '@/stores/taskStore';
import { useAgentStore } from '@/stores/agentStore';
import { useUIStore } from '@/stores/uiStore';
import { 
  X, 
  Clock,
  Play,
  CheckCircle
} from 'lucide-react';
import { formatDuration } from '@/lib/utils';
import type { Task, TaskPriority } from '@/types';

const priorityConfig: Record<TaskPriority, { label: string; className: string }> = {
  high: { 
    label: '高优先级', 
    className: 'bg-accent-rose/10 text-accent-rose' 
  },
  medium: { 
    label: '中优先级', 
    className: 'bg-accent-gold/10 text-accent-gold' 
  },
  low: { 
    label: '低优先级', 
    className: 'bg-accent-emerald/10 text-accent-emerald' 
  },
};

export function TaskPanel() {
  const selectedTask = useTaskStore((state) => state.selectedTask);
  const tasks = useTaskStore((state) => state.tasks);
  const agents = useAgentStore((state) => state.agents);
  const rightPanelOpen = useUIStore((state) => state.rightPanelOpen);
  const setRightPanelOpen = useUIStore((state) => state.setRightPanelOpen);
  const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);
  const selectTask = useTaskStore((state) => state.selectTask);
  
  const [filter, setFilter] = useState<Task['status'] | 'all'>('all');
  
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });
  
  const handleClose = () => {
    setRightPanelOpen(false);
    selectTask(null);
  };
  
  const getAgentById = (id?: string) => agents.find((a) => a.id === id);
  
  return (
    <div
      className={`absolute top-4 right-4 bottom-4 w-80 glass rounded-xl flex flex-col transition-transform duration-300 ${
        rightPanelOpen ? 'translate-x-0' : 'translate-x-[calc(100%+2rem)]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <h3 className="font-semibold">任务详情</h3>
        <button
          onClick={handleClose}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {/* Filters */}
      <div className="flex gap-1 p-3 border-b border-white/5">
        {(['all', 'pending', 'in_progress', 'completed'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              filter === status
                ? 'bg-accent-primary text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
            }`}
          >
            {status === 'all' && '全部'}
            {status === 'pending' && '待处理'}
            {status === 'in_progress' && '进行中'}
            {status === 'completed' && '已完成'}
          </button>
        ))}
      </div>
      
      {/* Task list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredTasks.map((task) => {
          const agent = getAgentById(task.assignedTo);
          const priority = priorityConfig[task.priority];
          
          return (
            <div
              key={task.id}
              onClick={() => selectTask(task)}
              className={`p-3 rounded-lg bg-bg-tertiary cursor-pointer transition-all hover:bg-bg-elevated ${
                selectedTask?.id === task.id ? 'ring-1 ring-accent-primary/50' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded ${priority.className}`}>
                  {priority.label}
                </span>
                <div className="flex items-center gap-1 text-xs text-text-muted">
                  <Clock className="w-3 h-3" />
                  {formatDuration(task.estimatedTime || 0)}
                </div>
              </div>
              
              {/* Title */}
              <h4 className="font-medium text-sm mb-1">{task.title}</h4>
              <p className="text-xs text-text-secondary line-clamp-2 mb-3">
                {task.description}
              </p>
              
              {/* Progress */}
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-muted">进度</span>
                  <span className="font-mono">{task.progress}%</span>
                </div>
                <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent-primary transition-all duration-500"
                    style={{ width: `${task.progress}%` }}
                  />
                </div>
              </div>
              
              {/* Footer */}
              <div className="flex items-center justify-between">
                {agent ? (
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-5 h-5 rounded overflow-hidden"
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
                    <span className="text-xs text-text-secondary">{agent.name}</span>
                  </div>
                ) : (
                  <span className="text-xs text-text-muted">未分配</span>
                )}
                
                {/* Status actions */}
                <div className="flex gap-1">
                  {task.status === 'pending' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateTaskStatus(task.id, 'in_progress');
                      }}
                      className="p-1 rounded hover:bg-accent-primary/20 text-accent-primary"
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {task.status === 'in_progress' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateTaskStatus(task.id, 'completed');
                      }}
                      className="p-1 rounded hover:bg-accent-emerald/20 text-accent-emerald"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Selected task details */}
      {selectedTask && (
        <div className="p-4 border-t border-white/5 bg-bg-tertiary/50">
          <h4 className="font-semibold text-sm mb-2">{selectedTask.title}</h4>
          <p className="text-xs text-text-secondary mb-3">
            {selectedTask.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {selectedTask.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded bg-bg-elevated text-text-secondary"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

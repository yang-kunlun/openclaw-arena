import { useAgentStore } from '@/stores/agentStore';
import { useUIStore } from '@/stores/uiStore';
import { getStatusColor, formatNumber } from '@/lib/utils';
import type { Agent } from '@/types';

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  const selectAgent = useAgentStore((state) => state.selectAgent);
  const selectedAgent = useAgentStore((state) => state.selectedAgent);
  const setRightPanelOpen = useUIStore((state) => state.setRightPanelOpen);
  
  const isSelected = selectedAgent?.id === agent.id;
  const statusColor = getStatusColor(agent.status);
  
  const handleClick = () => {
    selectAgent(agent);
    setRightPanelOpen(true);
  };
  
  return (
    <div
      onClick={handleClick}
      className={`flex-shrink-0 w-52 glass rounded-xl p-4 cursor-pointer transition-all duration-200 card-hover ${
        isSelected ? 'border-accent-primary/50 ring-1 ring-accent-primary/30' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div 
          className="w-10 h-10 rounded-lg overflow-hidden bg-bg-tertiary flex-shrink-0"
          style={{ boxShadow: `0 0 12px ${agent.themeColor}30` }}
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
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm truncate">{agent.name}</div>
          <div className="text-xs text-text-muted">{agent.roleName}</div>
        </div>
        <div 
          className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold"
          style={{ backgroundColor: `${agent.themeColor}20`, color: agent.themeColor }}
        >
          {agent.level}
        </div>
      </div>
      
      {/* Status bar */}
      <div className="mb-3">
        <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ 
              width: `${(agent.stats.energy / agent.stats.maxEnergy) * 100}%`,
              backgroundColor: statusColor
            }}
          />
        </div>
      </div>
      
      {/* Current task */}
      <div className="text-xs text-text-secondary truncate">
        {agent.currentTask ? (
          <span className="flex items-center gap-1">
            <span 
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: statusColor }}
            />
            {agent.currentTask.title}
          </span>
        ) : (
          <span className="text-text-muted">等待新任务...</span>
        )}
      </div>
      
      {/* Stats row */}
      <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/5">
        <div className="flex items-center gap-1 text-xs text-text-muted">
          <span className="font-mono text-text-primary">
            {formatNumber(agent.stats.tasksCompleted)}
          </span>
          <span>任务</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-text-muted">
          <span className="font-mono text-text-primary">{agent.stats.successRate}%</span>
          <span>成功率</span>
        </div>
      </div>
    </div>
  );
}

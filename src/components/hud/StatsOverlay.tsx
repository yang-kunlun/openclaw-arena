import { useAgentStore } from '@/stores/agentStore';
import { useTaskStore } from '@/stores/taskStore';
import { formatNumber } from '@/lib/utils';
import { Activity, CheckCircle, Zap, TrendingUp } from 'lucide-react';

export function StatsOverlay() {
  const agents = useAgentStore((state) => state.agents);
  const tasks = useTaskStore((state) => state.tasks);
  
  const onlineAgents = agents.filter((a) => a.status !== 'offline').length;
  const activeTasks = tasks.filter((t) => t.status === 'in_progress').length;
  const completedTasks = agents.reduce((sum, a) => sum + a.stats.tasksCompleted, 0);
  const avgSuccessRate = Math.round(
    agents.reduce((sum, a) => sum + a.stats.successRate, 0) / agents.length
  );
  
  const stats = [
    {
      label: '在线 Agent',
      value: onlineAgents,
      total: agents.length,
      color: 'text-accent-primary',
      icon: Activity,
    },
    {
      label: '活跃任务',
      value: activeTasks,
      color: 'text-accent-cyan',
      icon: Zap,
    },
    {
      label: '已完成',
      value: formatNumber(completedTasks),
      color: 'text-accent-emerald',
      icon: CheckCircle,
    },
    {
      label: '成功率',
      value: `${avgSuccessRate}%`,
      color: 'text-accent-gold',
      icon: TrendingUp,
    },
  ];
  
  return (
    <div className="flex gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="glass rounded-lg px-4 py-3 min-w-[100px]"
        >
          <div className="text-xs text-text-muted uppercase tracking-wider mb-1">
            {stat.label}
          </div>
          <div className={`text-xl font-bold font-mono ${stat.color}`}>
            {stat.value}
            {stat.total && (
              <span className="text-sm text-text-muted">/{stat.total}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

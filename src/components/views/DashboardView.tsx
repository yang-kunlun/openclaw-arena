import { useAgentStore } from '@/stores/agentStore';
import { useTaskStore } from '@/stores/taskStore';
import { 
  CheckCircle, 
  TrendingUp,
  Users,
  Target
} from 'lucide-react';
import { formatNumber, getStatusColor } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// Mock chart data
const performanceData = [
  { time: '00:00', tasks: 12, tokens: 2.5 },
  { time: '04:00', tasks: 8, tokens: 1.8 },
  { time: '08:00', tasks: 24, tokens: 5.2 },
  { time: '12:00', tasks: 32, tokens: 7.1 },
  { time: '16:00', tasks: 28, tokens: 6.3 },
  { time: '20:00', tasks: 18, tokens: 4.1 },
  { time: '23:59', tasks: 15, tokens: 3.2 },
];

const agentPerformanceData = [
  { name: '工程师', tasks: 523, efficiency: 98 },
  { name: '执行者', tasks: 412, efficiency: 94 },
  { name: '指挥官', tasks: 342, efficiency: 95 },
  { name: '设计师', tasks: 298, efficiency: 91 },
  { name: '规划师', tasks: 256, efficiency: 88 },
  { name: '研究员', tasks: 189, efficiency: 82 },
];

export function DashboardView() {
  const agents = useAgentStore((state) => state.agents);
  const tasks = useTaskStore((state) => state.tasks);
  
  const stats = {
    totalTasks: tasks.length,
    completedTasks: tasks.filter(t => t.status === 'completed').length,
    activeAgents: agents.filter(a => a.status !== 'offline').length,
    avgSuccessRate: Math.round(agents.reduce((sum, a) => sum + a.stats.successRate, 0) / agents.length),
    totalExperience: agents.reduce((sum, a) => sum + a.experience, 0),
    avgEfficiency: Math.round(agents.reduce((sum, a) => sum + a.stats.efficiency, 0) / agents.length),
  };
  
  const statCards = [
    {
      title: '总任务数',
      value: formatNumber(stats.totalTasks),
      trend: '+12%',
      trendUp: true,
      icon: CheckCircle,
      color: 'text-accent-primary',
      bgColor: 'bg-accent-primary/10',
    },
    {
      title: '已完成',
      value: formatNumber(stats.completedTasks),
      trend: '+8%',
      trendUp: true,
      icon: Target,
      color: 'text-accent-emerald',
      bgColor: 'bg-accent-emerald/10',
    },
    {
      title: '在线 Agent',
      value: `${stats.activeAgents}/${agents.length}`,
      trend: '100%',
      trendUp: true,
      icon: Users,
      color: 'text-accent-cyan',
      bgColor: 'bg-accent-cyan/10',
    },
    {
      title: '成功率',
      value: `${stats.avgSuccessRate}%`,
      trend: '+2%',
      trendUp: true,
      icon: TrendingUp,
      color: 'text-accent-gold',
      bgColor: 'bg-accent-gold/10',
    },
  ];
  
  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">仪表盘</h1>
        <p className="text-sm text-text-muted">系统性能概览与数据分析</p>
      </div>
      
      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="glass rounded-xl p-5 card-hover"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <span className="text-sm text-text-secondary">{card.title}</span>
              <div className={`w-10 h-10 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <div className={`text-3xl font-bold font-mono mb-1 ${card.color}`}>
              {card.value}
            </div>
            <div className={`text-xs flex items-center gap-1 ${card.trendUp ? 'text-accent-emerald' : 'text-accent-rose'}`}>
              <TrendingUp className="w-3 h-3" />
              {card.trend} vs 上周
            </div>
          </div>
        ))}
      </div>
      
      {/* Charts row */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Performance chart */}
        <div className="glass rounded-xl p-5">
          <h3 className="font-semibold mb-4">任务处理趋势</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a35" />
                <XAxis dataKey="time" stroke="#5c5c6e" fontSize={12} />
                <YAxis stroke="#5c5c6e" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e1e28',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="tasks"
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={{ fill: '#6366f1', strokeWidth: 0, r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="tokens"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  dot={{ fill: '#06b6d4', strokeWidth: 0, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Agent performance */}
        <div className="glass rounded-xl p-5">
          <h3 className="font-semibold mb-4">Agent 绩效对比</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentPerformanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a35" />
                <XAxis type="number" stroke="#5c5c6e" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#5c5c6e" fontSize={12} width={60} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e1e28',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="tasks" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Agent status table */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-semibold mb-4">Agent 状态详情</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-text-muted border-b border-white/5">
                <th className="pb-3 font-medium">Agent</th>
                <th className="pb-3 font-medium">状态</th>
                <th className="pb-3 font-medium">等级</th>
                <th className="pb-3 font-medium">完成任务</th>
                <th className="pb-3 font-medium">成功率</th>
                <th className="pb-3 font-medium">效率</th>
                <th className="pb-3 font-medium">能量</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((agent) => (
                <tr key={agent.id} className="border-b border-white/5 last:border-0">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-8 h-8 rounded-lg overflow-hidden"
                        style={{ boxShadow: `0 0 8px ${agent.themeColor}40` }}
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
                      <div>
                        <div className="font-medium text-sm">{agent.name}</div>
                        <div className="text-xs text-text-muted">{agent.roleName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span 
                      className="inline-flex items-center gap-1.5 text-xs"
                      style={{ color: getStatusColor(agent.status) }}
                    >
                      <span 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: getStatusColor(agent.status) }}
                      />
                      {agent.status === 'idle' && '空闲'}
                      {agent.status === 'working' && '工作中'}
                      {agent.status === 'busy' && '忙碌'}
                      {agent.status === 'offline' && '离线'}
                    </span>
                  </td>
                  <td className="py-3">
                    <span 
                      className="text-sm font-semibold"
                      style={{ color: agent.themeColor }}
                    >
                      Lv.{agent.level}
                    </span>
                  </td>
                  <td className="py-3 text-sm font-mono">
                    {formatNumber(agent.stats.tasksCompleted)}
                  </td>
                  <td className="py-3 text-sm font-mono">
                    {agent.stats.successRate}%
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent-primary"
                          style={{ width: `${agent.stats.efficiency}%` }}
                        />
                      </div>
                      <span className="text-xs">{agent.stats.efficiency}%</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ 
                            width: `${(agent.stats.energy / agent.stats.maxEnergy) * 100}%`,
                            backgroundColor: agent.stats.energy < 30 ? '#f43f5e' : '#10b981'
                          }}
                        />
                      </div>
                      <span className="text-xs">{agent.stats.energy}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

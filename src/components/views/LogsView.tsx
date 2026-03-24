import { useState, useEffect, useRef } from 'react';
import { useAgentStore } from '@/stores/agentStore';
import { 
  Search, 
  Filter,
  Download,
  Trash2,
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle
} from 'lucide-react';
import { INITIAL_LOGS } from '@/lib/constants';
import { formatTime } from '@/lib/utils';
import type { LogEntry, LogType } from '@/types';

const logTypeConfig: Record<LogType, { icon: React.ComponentType<{ className?: string }>; color: string; label: string }> = {
  info: { icon: Info, color: '#06b6d4', label: '信息' },
  success: { icon: CheckCircle, color: '#10b981', label: '成功' },
  warning: { icon: AlertTriangle, color: '#f59e0b', label: '警告' },
  error: { icon: AlertCircle, color: '#f43f5e', label: '错误' },
};

export function LogsView() {
  const agents = useAgentStore((state) => state.agents);
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<LogType | 'all'>('all');
  const [filterAgent, setFilterAgent] = useState<string>('all');
  const [autoScroll, setAutoScroll] = useState(true);
  const logsEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll to bottom
  useEffect(() => {
    if (autoScroll && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll]);
  
  // Simulate new logs
  useEffect(() => {
    const interval = setInterval(() => {
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      const types: LogType[] = ['info', 'success', 'warning', 'error'];
      const randomType = types[Math.floor(Math.random() * types.length)];
      
      const messages: Record<LogType, string[]> = {
        info: ['开始处理任务', '正在分析数据', '等待响应...', '同步状态中'],
        success: ['任务完成', '操作成功', '数据已保存', '连接已建立'],
        warning: ['响应较慢', '资源使用率较高', '检测到异常', '建议优化'],
        error: ['连接超时', '任务失败', '发生错误', '需要重试'],
      };
      
      const randomMessage = messages[randomType][Math.floor(Math.random() * messages[randomType].length)];
      
      const newLog: LogEntry = {
        id: Math.random().toString(36).substring(2, 15),
        timestamp: new Date(),
        agentId: randomAgent.id,
        agentName: randomAgent.name,
        type: randomType,
        message: randomMessage,
      };
      
      setLogs((prev) => {
        const updated = [...prev, newLog];
        // Keep only last 100 logs
        return updated.slice(-100);
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, [agents]);
  
  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.agentName?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || log.type === filterType;
    const matchesAgent = filterAgent === 'all' || log.agentId === filterAgent;
    return matchesSearch && matchesType && matchesAgent;
  });
  
  const clearLogs = () => {
    setLogs([]);
  };
  
  const exportLogs = () => {
    const data = JSON.stringify(logs, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `logs-${new Date().toISOString()}.json`;
    a.click();
  };
  
  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">实时日志</h1>
          <p className="text-sm text-text-muted">查看系统运行日志和 Agent 活动记录</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportLogs}
            className="btn btn-secondary"
          >
            <Download className="w-4 h-4" />
            导出
          </button>
          <button
            onClick={clearLogs}
            className="btn btn-secondary text-accent-rose hover:text-accent-rose"
          >
            <Trash2 className="w-4 h-4" />
            清空
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-2 bg-bg-tertiary border border-white/5 rounded-lg px-3 py-2 flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="搜索日志..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-muted flex-1"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as LogType | 'all')}
            className="bg-bg-tertiary border border-white/5 rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-primary/50"
          >
            <option value="all">所有类型</option>
            <option value="info">信息</option>
            <option value="success">成功</option>
            <option value="warning">警告</option>
            <option value="error">错误</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <select
            value={filterAgent}
            onChange={(e) => setFilterAgent(e.target.value)}
            className="bg-bg-tertiary border border-white/5 rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-primary/50"
          >
            <option value="all">所有 Agent</option>
            {agents.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>
        
        <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
          <input
            type="checkbox"
            checked={autoScroll}
            onChange={(e) => setAutoScroll(e.target.checked)}
            className="rounded border-white/20 bg-bg-tertiary text-accent-primary focus:ring-accent-primary"
          />
          自动滚动
        </label>
      </div>
      
      {/* Log stats */}
      <div className="flex gap-4 mb-4">
        {(['info', 'success', 'warning', 'error'] as LogType[]).map((type) => {
          const count = logs.filter((l) => l.type === type).length;
          const config = logTypeConfig[type];
          const IconComponent = config.icon;
          
          return (
            <div
              key={type}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-tertiary"
            >
              <div style={{ color: config.color }}>
                <IconComponent className="w-4 h-4" />
              </div>
              <span className="text-sm text-text-secondary">{config.label}</span>
              <span className="text-sm font-mono font-semibold" style={{ color: config.color }}>
                {count}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Log console */}
      <div
        ref={containerRef}
        className="flex-1 bg-[#0a0a0e] rounded-xl overflow-hidden flex flex-col font-mono text-sm"
      >
        {/* Header row */}
        <div className="flex items-center gap-4 px-4 py-2 bg-bg-tertiary border-b border-white/5 text-xs text-text-muted">
          <span className="w-20">时间</span>
          <span className="w-24">Agent</span>
          <span className="w-16">类型</span>
          <span className="flex-1">消息</span>
        </div>
        
        {/* Log entries */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredLogs.map((log) => {
            const config = logTypeConfig[log.type];
            const IconComponent = config.icon;
            
            return (
              <div
                key={log.id}
                className="flex items-start gap-4 px-3 py-2 rounded hover:bg-white/5 transition-colors"
              >
                <span className="w-20 text-text-muted text-xs">
                  {formatTime(log.timestamp)}
                </span>
                <span className="w-24 text-text-secondary truncate">
                  {log.agentName || 'System'}
                </span>
                <span className="w-16" style={{ color: config.color }}>
                  <IconComponent className="w-4 h-4" />
                </span>
                <span className="flex-1" style={{ color: config.color }}>
                  {log.message}
                </span>
              </div>
            );
          })}
          <div ref={logsEndRef} />
        </div>
      </div>
    </div>
  );
}

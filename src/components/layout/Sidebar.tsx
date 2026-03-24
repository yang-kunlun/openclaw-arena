import { 
  Box, 
  LayoutDashboard, 
  CheckSquare, 
  Terminal, 
  MessageSquare 
} from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';
import { useTaskStore } from '@/stores/taskStore';
import { NAV_ITEMS } from '@/lib/constants';
import type { ViewMode } from '@/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  box: Box,
  'layout-dashboard': LayoutDashboard,
  'check-square': CheckSquare,
  terminal: Terminal,
  'message-square': MessageSquare,
};

export function Sidebar() {
  const currentView = useUIStore((state) => state.currentView);
  const setCurrentView = useUIStore((state) => state.setCurrentView);
  const tasks = useTaskStore((state) => state.tasks);
  
  const pendingTasks = tasks.filter((t) => t.status === 'pending').length;
  
  const handleNavClick = (view: ViewMode) => {
    setCurrentView(view);
  };
  
  return (
    <aside className="w-64 bg-bg-secondary border-r border-white/5 flex flex-col z-10">
      {/* Main Navigation */}
      <div className="p-3">
        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 px-3">
          主视图
        </div>
        <nav className="space-y-0.5">
          {NAV_ITEMS.slice(0, 3).map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all relative ${
                  isActive
                    ? 'bg-accent-primary/10 text-accent-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-accent-primary rounded-r" />
                )}
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.id === 'tasks' && pendingTasks > 0 && (
                  <span className="bg-accent-primary text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                    {pendingTasks}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Monitoring */}
      <div className="p-3">
        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 px-3">
          监控
        </div>
        <nav className="space-y-0.5">
          {NAV_ITEMS.slice(3, 4).map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all relative ${
                  isActive
                    ? 'bg-accent-primary/10 text-accent-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-accent-primary rounded-r" />
                )}
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Collaboration */}
      <div className="p-3">
        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 px-3">
          协作
        </div>
        <nav className="space-y-0.5">
          {NAV_ITEMS.slice(4).map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all relative ${
                  isActive
                    ? 'bg-accent-primary/10 text-accent-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-accent-primary rounded-r" />
                )}
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Bottom stats */}
      <div className="mt-auto p-4 border-t border-white/5">
        <div className="bg-bg-tertiary rounded-lg p-3">
          <div className="text-xs text-text-muted mb-2">系统状态</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
            <span className="text-sm font-medium">运行正常</span>
          </div>
          <div className="mt-2 text-xs text-text-muted">
            6 个 Agent 在线
          </div>
        </div>
      </div>
    </aside>
  );
}

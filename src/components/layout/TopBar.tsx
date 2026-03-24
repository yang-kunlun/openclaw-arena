import { 
  Search, 
  Bell, 
  Settings, 
  Command,
  ChevronDown 
} from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';

export function TopBar() {
  const addNotification = useUIStore((state) => state.addNotification);
  
  const handleNotificationClick = () => {
    addNotification({
      title: '新消息',
      message: '工程师完成了数据库优化任务',
      type: 'success',
    });
  };
  
  return (
    <header className="h-14 bg-bg-secondary border-b border-white/5 flex items-center justify-between px-4 z-20 relative">
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
            <svg 
              viewBox="0 0 24 24" 
              className="w-5 h-5 text-white"
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/>
              <line x1="12" y1="22" x2="12" y2="15.5"/>
              <polyline points="22 8.5 12 15.5 2 8.5"/>
            </svg>
          </div>
          <span className="font-semibold text-lg">
            Open<span className="text-accent-primary">Claw</span>
          </span>
        </div>
        
        {/* Search bar */}
        <div className="flex items-center gap-2 bg-bg-tertiary border border-white/5 rounded-lg px-3 py-1.5 w-80 focus-within:border-accent-primary/50 transition-colors">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="搜索 Agent、任务、日志..."
            className="bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-muted flex-1"
          />
          <div className="flex items-center gap-1 text-xs text-text-muted bg-bg-elevated px-1.5 py-0.5 rounded">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </div>
      </div>
      
      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Notification button */}
        <button 
          onClick={handleNotificationClick}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-rose rounded-full" />
        </button>
        
        {/* Settings button */}
        <button className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        
        {/* User menu */}
        <div className="flex items-center gap-2 pl-2 ml-2 border-l border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-primary flex items-center justify-center text-sm font-semibold">
            A
          </div>
          <span className="text-sm font-medium">Admin</span>
          <ChevronDown className="w-4 h-4 text-text-muted" />
        </div>
      </div>
    </header>
  );
}

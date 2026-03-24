import { useEffect } from 'react';
import { TopBar } from '@/components/layout/TopBar';
import { Sidebar } from '@/components/layout/Sidebar';
import { ArenaView } from '@/components/views/ArenaView';
import { DashboardView } from '@/components/views/DashboardView';
import { TasksView } from '@/components/views/TasksView';
import { LogsView } from '@/components/views/LogsView';
import { ChatView } from '@/components/views/ChatView';
import { useUIStore } from '@/stores/uiStore';
import { useAgentStore } from '@/stores/agentStore';
import { useTaskStore } from '@/stores/taskStore';
import './styles/globals.css';

function App() {
  const currentView = useUIStore((state) => state.currentView);
  const agents = useAgentStore((state) => state.agents);
  const updateAgentStatus = useAgentStore((state) => state.updateAgentStatus);
  const updateTaskProgress = useTaskStore((state) => state.updateTaskProgress);
  const tasks = useTaskStore((state) => state.tasks);
  
  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update agent status
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      if (randomAgent && Math.random() > 0.7) {
        const statuses = ['idle', 'working', 'busy'] as const;
        const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
        updateAgentStatus(randomAgent.id, newStatus);
      }
      
      // Update task progress
      const activeTasks = tasks.filter((t) => t.status === 'in_progress');
      activeTasks.forEach((task) => {
        if (Math.random() > 0.5 && task.progress < 100) {
          updateTaskProgress(task.id, Math.min(100, task.progress + Math.random() * 5));
        }
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, [agents, tasks, updateAgentStatus, updateTaskProgress]);
  
  const renderView = () => {
    switch (currentView) {
      case 'arena':
        return <ArenaView />;
      case 'dashboard':
        return <DashboardView />;
      case 'tasks':
        return <TasksView />;
      case 'logs':
        return <LogsView />;
      case 'chat':
        return <ChatView />;
      default:
        return <ArenaView />;
    }
  };
  
  return (
    <div className="h-screen flex flex-col bg-bg-primary">
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 relative overflow-hidden">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;

import { useEffect } from 'react';
import { Scene } from '@/components/3d/Scene';
import { AgentCard } from '@/components/hud/AgentCard';
import { StatsOverlay } from '@/components/hud/StatsOverlay';
import { TaskPanel } from '@/components/hud/TaskPanel';
import { useAgentStore } from '@/stores/agentStore';
import { useUIStore } from '@/stores/uiStore';

export function ArenaView() {
  const agents = useAgentStore((state) => state.agents);
  const setRightPanelOpen = useUIStore((state) => state.setRightPanelOpen);
  
  // Close right panel when switching to arena view
  useEffect(() => {
    setRightPanelOpen(false);
  }, [setRightPanelOpen]);
  
  return (
    <div className="relative w-full h-full">
      {/* 3D Scene */}
      <Scene />
      
      {/* HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none p-6 flex flex-col">
        {/* Top stats */}
        <div className="flex justify-between items-start pointer-events-auto">
          <div>
            <h1 className="text-2xl font-bold mb-1">Agent 竞技场</h1>
            <p className="text-sm text-text-muted">实时监控所有 Agent 工作状态</p>
          </div>
          <StatsOverlay />
        </div>
        
        {/* Bottom agent cards */}
        <div className="mt-auto pointer-events-auto">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </div>
      
      {/* Right panel */}
      <TaskPanel />
    </div>
  );
}

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';
import type { Agent, AgentStatus, Task } from '@/types';
import { INITIAL_AGENTS } from '@/lib/constants';

interface AgentState {
  agents: Agent[];
  selectedAgent: Agent | null;
  
  // Actions
  setAgents: (agents: Agent[]) => void;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  selectAgent: (agent: Agent | null) => void;
  updateAgentStatus: (id: string, status: AgentStatus) => void;
  assignTask: (agentId: string, task: Task) => void;
  completeTask: (agentId: string, taskId: string, experience: number) => void;
  addExperience: (id: string, exp: number) => void;
  updateAgentPosition: (id: string, position: [number, number, number]) => void;
}

export const useAgentStore = create<AgentState>()(
  persist(
    immer((set) => ({
      agents: INITIAL_AGENTS,
      selectedAgent: null,
      
      setAgents: (agents) => set({ agents }),
      
      updateAgent: (id, updates) =>
        set((state) => {
          const agent = state.agents.find((a) => a.id === id);
          if (agent) {
            Object.assign(agent, updates);
          }
        }),
      
      selectAgent: (agent) => set({ selectedAgent: agent }),
      
      updateAgentStatus: (id, status) =>
        set((state) => {
          const agent = state.agents.find((a) => a.id === id);
          if (agent) {
            agent.status = status;
          }
        }),
      
      assignTask: (agentId, task) =>
        set((state) => {
          const agent = state.agents.find((a) => a.id === agentId);
          if (agent) {
            agent.currentTask = task;
            agent.status = 'working';
          }
        }),
      
      completeTask: (agentId, _taskId, experience) =>
        set((state) => {
          const agent = state.agents.find((a) => a.id === agentId);
          if (agent) {
            agent.currentTask = undefined;
            agent.status = 'idle';
            agent.stats.tasksCompleted += 1;
            agent.experience += experience;
            
            // Check level up
            if (agent.experience >= agent.maxExperience) {
              agent.level += 1;
              agent.experience = agent.experience - agent.maxExperience;
              agent.maxExperience = Math.floor(agent.maxExperience * 1.2);
            }
          }
        }),
      
      addExperience: (id, exp) =>
        set((state) => {
          const agent = state.agents.find((a) => a.id === id);
          if (agent) {
            agent.experience += exp;
            if (agent.experience >= agent.maxExperience) {
              agent.level += 1;
              agent.experience = agent.experience - agent.maxExperience;
              agent.maxExperience = Math.floor(agent.maxExperience * 1.2);
            }
          }
        }),
      
      updateAgentPosition: (id, position) =>
        set((state) => {
          const agent = state.agents.find((a) => a.id === id);
          if (agent) {
            agent.position = position;
          }
        }),
    })),
    {
      name: 'agent-storage',
      partialize: (state) => ({ agents: state.agents }),
    }
  )
);

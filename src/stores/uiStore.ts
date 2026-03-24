import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { ViewMode, Notification } from '@/types';

interface UIState {
  currentView: ViewMode;
  sidebarOpen: boolean;
  rightPanelOpen: boolean;
  notifications: Notification[];
  isLoading: boolean;
  
  // Actions
  setCurrentView: (view: ViewMode) => void;
  toggleSidebar: () => void;
  toggleRightPanel: () => void;
  setRightPanelOpen: (open: boolean) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  setIsLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>()(
  immer((set) => ({
    currentView: 'arena',
    sidebarOpen: true,
    rightPanelOpen: false,
    notifications: [],
    isLoading: false,
    
    setCurrentView: (view) => set({ currentView: view }),
    
    toggleSidebar: () =>
      set((state) => {
        state.sidebarOpen = !state.sidebarOpen;
      }),
    
    toggleRightPanel: () =>
      set((state) => {
        state.rightPanelOpen = !state.rightPanelOpen;
      }),
    
    setRightPanelOpen: (open) => set({ rightPanelOpen: open }),
    
    addNotification: (notification) =>
      set((state) => {
        const newNotification: Notification = {
          ...notification,
          id: Math.random().toString(36).substring(2, 15),
          timestamp: new Date(),
          read: false,
        };
        state.notifications.unshift(newNotification);
        // Keep only last 50 notifications
        if (state.notifications.length > 50) {
          state.notifications.pop();
        }
      }),
    
    markNotificationAsRead: (id) =>
      set((state) => {
        const notification = state.notifications.find((n) => n.id === id);
        if (notification) {
          notification.read = true;
        }
      }),
    
    clearNotifications: () => set({ notifications: [] }),
    
    setIsLoading: (loading) => set({ isLoading: loading }),
  }))
);

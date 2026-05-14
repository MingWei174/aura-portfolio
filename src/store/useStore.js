import { create } from 'zustand';

export const useStore = create((set) => ({
  // 系統狀態
  currentPage: 0,
  currentEnv: 'FREEDOM',
  focusedProject: null,
  isSidebarOpen: false,

  // Modals & Overlays
  isPwdModalOpen: false,
  isAdminModalOpen: false,
  isFullProjectOpen: false,
  adminActiveTab: 'projects',
  
  // Toasts & Loading
  toasts: [],
  isLoading: true,
  loadingText: 'AURA LOADING...',

  // 資料狀態
  profileData: {
    name: "王小明",
    title: "國立某某大學 / 資訊工程系",
    avatar: "",
    details: []
  },
  projectsData: [],

  // Actions (修改狀態的函式)
  setPage: (index) => set({ currentPage: index }),
  setEnv: (env) => set({ currentEnv: env }),
  setFocus: (project) => set({ focusedProject: project }),
  toggleSidebar: (isOpen) => set((state) => ({ 
    isSidebarOpen: isOpen !== undefined ? isOpen : !state.isSidebarOpen 
  })),
  
  // Modals & UI Actions
  setPwdModalOpen: (isOpen) => set({ isPwdModalOpen: isOpen }),
  setAdminModalOpen: (isOpen) => set({ isAdminModalOpen: isOpen }),
  setFullProjectOpen: (isOpen) => set({ isFullProjectOpen: isOpen }),
  setAdminActiveTab: (tab) => set({ adminActiveTab: tab }),
  setIsLoading: (isLoading, text = 'AURA LOADING...') => set({ isLoading, loadingText: text }),
  
  addToast: (msg, type = 'success') => set((state) => ({
    toasts: [...state.toasts, { id: Date.now(), msg, type }]
  })),
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter(t => t.id !== id)
  })),

  // 更新資料的 Actions
  setProfileData: (data) => set({ profileData: data }),
  setProjectsData: (data) => set({ projectsData: data }),
}));
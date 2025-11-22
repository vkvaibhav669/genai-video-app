import { create } from 'zustand';

export interface Video {
    id: string;
    url: string;
    prompt: string;
    createdAt: Date;
    thumbnail?: string;
}

interface AppState {
    videos: Video[];
    addVideo: (video: Video) => void;
    removeVideo: (id: string) => void;
    currentVideo: Video | null;
    setCurrentVideo: (video: Video | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
    videos: [],
    addVideo: (video) => set((state) => ({ videos: [video, ...state.videos] })),
    removeVideo: (id) => set((state) => ({ videos: state.videos.filter((v) => v.id !== id) })),
    currentVideo: null,
    setCurrentVideo: (video) => set({ currentVideo: video }),
}));

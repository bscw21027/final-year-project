import { create } from 'zustand';

interface PopularState {
    activeTab: string;
    favorites: { [key: string]: boolean };
    setActiveTab: (tab: string) => void;
    toggleFavorite: (index: string) => void;
}

export const usePopularStore = create<PopularState>((set) => ({
    activeTab: 'Clothes',
    favorites: {},
    setActiveTab: (tab: string) => set({ activeTab: tab }),
    toggleFavorite: (index: string) => set((state) => ({
        favorites: {
            ...state.favorites,
            [index]: !state.favorites[index],
        },
    })),
}));
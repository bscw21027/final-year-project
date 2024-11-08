import { create } from 'zustand';

interface FavoritesState {
    favorites: { [key: string]: boolean };
    toggleFavorite: (key: string) => void;
}

export const useFavoritesStore = create<FavoritesState>((set) => ({
    favorites: {},
    toggleFavorite: (key: string) => {
        set((state: FavoritesState) => ({
            favorites: {
                ...state.favorites,
                [key]: !state.favorites[key],
            },
        }));
    },
}));
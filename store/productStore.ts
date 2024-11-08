import { create } from 'zustand';

interface ProductState {
    selectedImage: string;
    selectedSize: string | null;
    selectedColor: string | null;
    isHeartRed: boolean;
    isAddedToCart: boolean;
    setSelectedImage: (image: string) => void;
    setSelectedSize: (size: string | null) => void;
    setSelectedColor: (color: string | null) => void;
    toggleHeart: () => void;
    setAddedToCart: (added: boolean) => void;
}

export const useProductStore = create<ProductState>((set) => ({
    selectedImage: '',
    selectedSize: null,
    selectedColor: null,
    isHeartRed: false,
    isAddedToCart: false,
    setSelectedImage: (image: string) => set({ selectedImage: image }),
    setSelectedSize: (size: string | null) => set({ selectedSize: size }),
    setSelectedColor: (color: string | null) => set({ selectedColor: color }),
    toggleHeart: () => set((state) => ({ isHeartRed: !state.isHeartRed })),
    setAddedToCart: (added: boolean) => set({ isAddedToCart: added }),
}));
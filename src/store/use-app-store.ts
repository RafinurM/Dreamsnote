import { create } from "zustand";

interface IAppStore {
    coverIsActive: boolean;
    changeCover: () => void;
}

export const useAppStore = create<IAppStore>()((set) => ({
    coverIsActive: true,
    changeCover: () => set((state) => ({coverIsActive: !state.coverIsActive}))
}));

export const useCoverIsActive = () => useAppStore(state => state.coverIsActive);
export const changeCover = () => useAppStore.getState().changeCover;


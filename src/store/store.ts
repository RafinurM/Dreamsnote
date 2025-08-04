import { create } from "zustand";

interface IInititalState {
    dreamlineVisible: boolean;
}

const initialState: IInititalState = {
    dreamlineVisible: true,
}

const useStore = create((set) => ({
    dreamlineVisible: true,
}))
import { create } from "zustand";
import type { IUser } from "../types/user";
import { user } from "../shared/api/mock";


interface IUserStore {
    user: IUser;
    isAuth: boolean;
}

export const useUserStore = create<IUserStore>()(() => ({
    user: user,
    isAuth: true,
}));

export const useUser = () => useUserStore(state => state.user);
export const useIsAuth = () => useUserStore(state => state.isAuth);


import type { IDream } from "../types/dreams";

export const URL = import.meta.env.VITE_DREAMERS_API;

export const checkResponse = <T>(res: Response): Promise<T> =>
  res.ok ? res.json() : res.json().then((err) => Promise.reject(err));

type TServerResponse<T> = {
  success: boolean;
} & T;

type TDreamsResponce = TServerResponse<{
  data: IDream[];
}>;

export const getDreamsApi = () => {
  fetch(`${URL}/dreams`)
    .then((res) => checkResponse<TDreamsResponce>(res))
    .then((data) => {
      if (data?.success) return data.data;
      return Promise.reject(data);
    });
};

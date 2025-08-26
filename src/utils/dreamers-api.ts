// export const URL =
//   import.meta.env.VITE_DREAMERS_API || "http://194.58.114.189:3000"; прод

// import { useUserStore } from "../store/use-user-store";
import type { IDream } from "../types/dreams";
import type { RegisterFormSchema } from "./zod-schema";
export interface IUserResponse {
  user?: unknown;
  success?: boolean;
  data?: unknown;
}
export const URL = import.meta.env.VITE_DREAMERS_API || "http://localhost:3000";
export const getAccessToken = (): string | null => {
  return localStorage.getItem("accessToken");
};
export const setAccessToken = (token: string) => {
  localStorage.setItem("accessToken", token);
};
export const removeAccessToken = () => {
  localStorage.removeItem("accessToken");
};

export const checkResponse = async <T>(res: Response): Promise<T> =>
  res.ok ? res.json() : res.json().then((err) => Promise.reject(err));

// export const getUser = async (): Promise<unknown | null> => {
//   const token = getAccessToken();
//   if (!token) {
//     return null;
//   }
//   let res: Response;
//   try {
//     res = await fetch(`${URL}/auth/me`, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//     });
//   } catch {
//     return null;
//   }
//   if (!res.ok) {
//     const refreshTokenValue = localStorage.getItem("refreshToken");
//     if (refreshTokenValue) {
//       try {
//         const refreshRes = await fetch(`${URL}/auth/token`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ token: refreshTokenValue }),
//         });
//         if (refreshRes.ok) {
//           const refreshData = await refreshRes.json();
//           const newAccessToken = refreshData?.accessToken;
//           if (newAccessToken) {
//             setAccessToken(newAccessToken);
//             res = await fetch(`${URL}/auth/me`, {
//               method: "GET",
//               headers: {
//                 "Content-Type": "application/json",
//                 Authorization: `Bearer ${newAccessToken}`,
//               },
//             });
//           } else {
//             return null;
//           }
//         } else {
//           return null;
//         }
//       } catch {
//         return null;
//       }
//     } else {
//       return null;
//     }
//   }
//   const data = await checkResponse<IUserResponse | any>(res as any);

//   // извлечь user из разных форматов ответа
//   const user = (data as any)?.user ?? (data as any)?.data ?? data;
//   if (user) {
//     useUserStore.setState({ user, isAuth: true });
//   }

//   return user ?? null;
// };

export const getDreamsApi = async (): Promise<IDream[]> => {
  const res = await fetch(`${URL}/dreams`);
  const data = await checkResponse<{ data?: IDream[]; success?: boolean }>(res);
  return Array.isArray(data) ? data : data?.data ?? [];
};

export const getDreamByIdApi = async (id: number) => {
  const responce = await fetch(`${URL}/dreams/${id}`);
  const data = await responce.json();
  if (responce.ok && data.success) {
    return data.data;
  } else {
    return new Error(data);
  }
};

export const createDreamApi = async (
  payload: Partial<IDream>
) => {
  const responce = await fetch(`${URL}/dreams`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await checkResponse(responce);
  return data;
};

export const likeDreamApi = async (userId: number, dreamId: number) => {
  const res = await fetch(`${URL}/dreams/${dreamId}/like`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || "Failed to like dream");
  }
  return res.json();
};

export const registerUserApi = async (data: RegisterFormSchema) => {
  const responce = await fetch(`${URL}/auth/register`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
  return responce;
};

export const loginUserApi = async (data: {
  name: string;
  password: string;
}) => {
  const responce = await fetch(`${URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return responce;
};



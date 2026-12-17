import { set } from "zod";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,

      setUser: (user) => set({ user }),
      removeUser: () => set({ user: null }),
    }),
    {
        name:"auth-user",
    }
  )
);

export default useAuthStore;
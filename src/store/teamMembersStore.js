import { getMembers } from "../services/MemberServices";
import { create } from "zustand";

const useTeamMembersStore = create((set, get) => ({
  members: [],
  hasLoaded: false,
  isLoading: false,
  error: null,

  setMembers: (members) =>
    set({
      members,
      hasLoaded: true,
      error: null,
    }),

  fetchMembers: async () => {
    if (get().hasLoaded || get().isLoading) return;

    set({ isLoading: true, error: null });

    try {
      const members = await getMembers();

      set({
        members,
        hasLoaded: true,
        isLoading: false,
        error: false,
      });
    } catch (error) {
      set({
        error: error.message || "Failed to Loading members",
        isLoading: false,
      });
    }
  },
}));

export default useTeamMembersStore;

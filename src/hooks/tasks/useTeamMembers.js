import { useQuery } from "@tanstack/react-query";
import { getTeamMembers } from "../../services/taskServices";

export const useTeamMembers = () => {
  return useQuery({
    queryKey: ["teamMembers"],
    queryFn: getTeamMembers,
  });
};

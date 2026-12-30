
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateMember } from "../../services/MemberServices";

export const useUpdateMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMember,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["members"],
      });
    },
  });
};

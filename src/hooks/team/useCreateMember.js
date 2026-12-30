
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createMember } from "../../services/MemberServices";

export const useCreateMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMember,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["members"],
      });
    },
  });
};

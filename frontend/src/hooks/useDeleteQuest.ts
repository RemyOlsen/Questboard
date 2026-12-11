import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteQuest } from "../api/quests";

export function useDeleteQuest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteQuest,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });
}

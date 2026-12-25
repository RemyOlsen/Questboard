import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createQuest } from "../api/quests";

export function useCreateQuest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createQuest,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });
}

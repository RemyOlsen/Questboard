import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateQuest } from "../api/quests";
import type { Quest, UpdateQuestRequest } from "../types/quest";

export function useUpdateQuest(questId: Quest["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updatedQuest: UpdateQuestRequest) =>
      updateQuest(questId, updatedQuest),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });
}

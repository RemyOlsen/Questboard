import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateQuestPriority } from "../api/quests";
import type { Quest, UpdateQuestPriorityRequest } from "../types/quest";

export function useUpdateQuestPriority(questId: Quest["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (priorityRequest: UpdateQuestPriorityRequest) =>
      updateQuestPriority(questId, priorityRequest),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });
}

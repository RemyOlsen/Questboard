import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateQuestDueDate } from "../api/quests";
import type { Quest, UpdateQuestDueDateRequest } from "../types/quest";

export function useUpdateQuestDueDate(questId: Quest["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dueDateRequest: UpdateQuestDueDateRequest) =>
      updateQuestDueDate(questId, dueDateRequest),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });
}

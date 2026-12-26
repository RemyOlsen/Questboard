import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateQuestStatus } from "../api/quests";
import type { Quest, UpdateQuestStatusRequest } from "../types/quest";

export function useUpdateQuestStatus(questId: Quest["id"]) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (statusRequest: UpdateQuestStatusRequest) =>
      updateQuestStatus(questId, statusRequest),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });
}

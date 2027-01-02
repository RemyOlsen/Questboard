import { useQuery } from "@tanstack/react-query";
import { fetchQuestRewardPreview } from "../api/quests";
import type { QuestEffortPoints } from "../types/quest";

export function useQuestRewardPreview(effortPoints: QuestEffortPoints) {
  return useQuery({
    queryKey: ["questRewardPreview", effortPoints],
    queryFn: () => fetchQuestRewardPreview(effortPoints),
  });
}

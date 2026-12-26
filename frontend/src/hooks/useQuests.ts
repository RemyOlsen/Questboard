import { useQuery } from "@tanstack/react-query";
import { fetchQuests } from "../api/quests";

export function useQuests() {
  return useQuery({
    queryKey: ["quests"],
    queryFn: fetchQuests,
  });
}

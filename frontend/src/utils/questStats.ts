import type { Quest } from "../types/quest";

export function getQuestStats(quests: Quest[]) {
  const totalQuests = quests.length;

  const inProgressQuests = quests.filter(
    (quest) => quest.status === "InProgress",
  ).length;

  const completedQuests = quests.filter(
    (quest) => quest.status === "Completed",
  ).length;

  const totalXp = quests.reduce((total, quest) => total + quest.xpReward, 0);

  const potentialXp = quests
    .filter((quest) => quest.status === "Todo" || quest.status === "InProgress")
    .reduce((total, quest) => total + quest.xpReward, 0);

  const completedQuestXp = quests
    .filter((quest) => quest.status === "Completed")
    .reduce((total, quest) => total + quest.xpReward, 0);

  return {
    totalQuests,
    inProgressQuests,
    completedQuests,
    potentialXp,
    completedQuestXp,
    totalXp,
  };
}

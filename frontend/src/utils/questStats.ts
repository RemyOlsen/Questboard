import type { Quest } from "../types/quest";
import { getQuestDeadlineState } from "./questDeadline";

export function getQuestStats(quests: Quest[]) {
  const todo = quests.filter((quest) => quest.status === "Todo");
  const inProgress = quests.filter((quests) => quests.status === "InProgress");
  const completed = quests.filter((quests) => quests.status === "Completed");
  const active = [...todo, ...inProgress];

  const totalQuests = quests.length;
  const activeQuests = active.length;
  const inProgressQuests = inProgress.length;
  const completedQuests = completed.length;

  const overdueQuests = active.filter(
    (quest) => getQuestDeadlineState(quest.dueDate, quest.status) === "overdue",
  ).length;

  const remainingEffort = active.reduce(
    (total, quest) => total + (quest.effortPoints ?? 0),
    0,
  );

  const unestimatedQuests = active.filter(
    (quest) => quest.effortPoints === null,
  ).length;

  const availableXp = todo.reduce(
    (total, quest) => total + quest.rewardPreview.adventurerXp,
    0,
  );

  const inProgressXp = inProgress.reduce(
    (total, quest) => total + quest.rewardPreview.adventurerXp,
    0,
  );

  const completedXp = completed.reduce(
    (total, quest) => total + quest.rewardPreview.adventurerXp,
    0,
  );

  const potentialXp = availableXp + inProgressXp;

  const totalXp = potentialXp + completedXp;

  console.table(
    quests.map((quest) => ({
      title: quest.title,
      status: quest.status,
      effort: quest.effortPoints,
      dueDate: quest.dueDate,
      xp: quest.rewardPreview.adventurerXp,
    })),
  );

  console.table({
    totalQuests,
    activeQuests,
    inProgressQuests,
    completedQuests,
    overdueQuests,
    remainingEffort,
    unestimatedQuests,
    availableXp,
    inProgressXp,
    completedXp,
    potentialXp,
    totalXp,
  });

  console.assert(
    activeQuests === todo.length + inProgressQuests,
    "Active quest count is incorrect",
  );

  console.assert(
    potentialXp === availableXp + inProgressXp,
    "Potential XP is incorrect",
  );

  console.assert(
    totalXp === availableXp + inProgressXp + completedXp,
    "Total XP is incorrect",
  );

  console.assert(remainingEffort >= 0, "Remaining effort cannot be negative");

  console.assert(
    unestimatedQuests <= activeQuests,
    "Unestimated quest count exceeds active quest count",
  );

  console.assert(
    overdueQuests <= activeQuests,
    "Overdue quest count exceeds active quest count",
  );

  return {
    totalQuests,
    activeQuests,
    inProgressQuests,
    completedQuests,
    overdueQuests,
    remainingEffort,
    unestimatedQuests,
    availableXp,
    inProgressXp,
    completedXp,
    potentialXp,
    totalXp,
  };
}

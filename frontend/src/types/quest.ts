export type QuestStatus = "Todo" | "InProgress" | "Completed" | "Archived";
export type QuestPriority = "Low" | "Medium" | "High" | "Urgent";
export type QuestEffortPoints = 1 | 2 | 3 | 5 | 8 | 13 | 21 | null;

export interface Quest {
  id: number;
  title: string;
  description: string;
  xpReward: number;
  effortPoints: QuestEffortPoints;
  status: QuestStatus;
  priority: QuestPriority;
  dueDate: string | null;
  rewardPreview: QuestRewardPreview;
}

// Typescript equivalent of backend's CreateQuestDto
export interface CreateQuestRequest {
  title: string;
  description: string;
  xpReward: number;
  effortPoints: QuestEffortPoints;
}
// export type CreateQuestRequest = Omit<Quest, "id">;

export interface UpdateQuestRequest {
  title: string;
  description: string;
  xpReward: number;
  effortPoints: QuestEffortPoints;
}

export interface UpdateQuestStatusRequest {
  status: QuestStatus;
}

export interface UpdateQuestPriorityRequest {
  priority: QuestPriority;
}

export interface UpdateQuestDueDateRequest {
  dueDate: string | null;
}

export interface QuestRewardPreview {
  adventurerXp: number;
  gold: number;
  supplies: number;
}

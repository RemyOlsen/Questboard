export type QuestStatus = "Todo" | "InProgress" | "Completed" | "Archived";
export type QuestPriority = "Low" | "Medium" | "High" | "Urgent";

export interface Quest {
  id: number;
  title: string;
  description: string;
  xpReward: number;
  status: QuestStatus;
  priority: QuestPriority;
  dueDate: string | null;
}

// Typescript equivalent of backend's CreateQuestDto
export interface CreateQuestRequest {
  title: string;
  description: string;
  xpReward: number;
}
// export type CreateQuestRequest = Omit<Quest, "id">;

export interface UpdateQuestRequest {
  title: string;
  description: string;
  xpReward: number;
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

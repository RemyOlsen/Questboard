import type {
  Quest,
  CreateQuestRequest,
  UpdateQuestRequest,
  UpdateQuestStatusRequest,
  UpdateQuestPriorityRequest,
  UpdateQuestDueDateRequest,
  QuestEffortPoints,
  QuestRewardPreview,
} from "../types/quest";

const API_URL = "http://localhost:5102";

export async function fetchQuests(): Promise<Quest[]> {
  const response = await fetch(`${API_URL}/api/quests`);

  if (!response.ok) {
    throw new Error("Failed to fetch quests");
  }

  return response.json();
}

export async function createQuest(quest: CreateQuestRequest): Promise<Quest> {
  const response = await fetch(`${API_URL}/api/quests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(quest),
  });

  if (!response.ok) {
    throw new Error("Failed to create quest");
  }

  return response.json();
}

export async function deleteQuest(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/api/quests/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Failed to delete quest with id: ${id}`);
  }
}

export async function updateQuest(
  id: Quest["id"],
  quest: UpdateQuestRequest,
): Promise<Quest> {
  const response = await fetch(`${API_URL}/api/quests/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(quest),
  });

  if (!response.ok) {
    throw new Error(`Failed to update quest with id: ${id}`);
  }

  return response.json();
}

export async function updateQuestStatus(
  id: Quest["id"],
  request: UpdateQuestStatusRequest,
): Promise<Quest> {
  const response = await fetch(`${API_URL}/api/quests/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to update status on quest with id: ${id}`);
  }

  return response.json();
}

export async function updateQuestPriority(
  id: Quest["id"],
  request: UpdateQuestPriorityRequest,
): Promise<Quest> {
  const response = await fetch(`${API_URL}/api/quests/${id}/priority`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to update priority on quest with id: ${id}`);
  }

  return response.json();
}

export async function updateQuestDueDate(
  id: Quest["id"],
  request: UpdateQuestDueDateRequest,
): Promise<Quest> {
  const response = await fetch(`${API_URL}/api/quests/${id}/due-date`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to update the due date with id: ${id}`);
  }

  return response.json();
}

export async function fetchQuestRewardPreview(
  effortPoints: QuestEffortPoints,
): Promise<QuestRewardPreview> {
  const query = effortPoints === null ? "" : `?effortPoints=${effortPoints}`;

  const response = await fetch(`${API_URL}/api/quests/reward-preview${query}`);

  if (!response.ok) {
    throw new Error("Failed to fetch quest reward preview");
  }

  return response.json();
}

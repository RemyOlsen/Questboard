import type {
  Quest,
  CreateQuestRequest,
  UpdateQuestRequest,
  UpdateQuestStatusRequest,
  UpdateQuestPriorityRequest,
} from "../types/quest";

const API_URL = "http://localhost:5102";

export async function fetchQuests(): Promise<Quest[]> {
  const response = await fetch(`${API_URL}/api/quests`);

  if (!response.ok) {
    throw new Error("Failed to fetch quests");
  }

  return response.json() as Promise<Quest[]>;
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
    throw new Error(`Failed to fetch quest with id: ${id}`);
  }
}

export async function updateQuest(
  id: number,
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
  id: number,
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
  id: number,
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

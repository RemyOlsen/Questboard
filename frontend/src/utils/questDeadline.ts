import type { Quest } from "../types/quest";
import { addDays, getLocalDateString } from "./dateUtils";

export type QuestDeadlineState =
  | "none"
  | "inactive"
  | "completed"
  | "overdue"
  | "today"
  | "tomorrow"
  | "upcoming";

export function getQuestDeadlineState(
  dueDate: Quest["dueDate"],
  status: Quest["status"],
  today: string = getLocalDateString(),
): QuestDeadlineState {
  if (dueDate === null) return "none";

  if (status === "Archived") return "inactive";

  if (status === "Completed") return "completed";

  if (dueDate < today) return "overdue";

  if (dueDate === today) return "today";

  if (dueDate === addDays(today, 1)) return "tomorrow";

  return "upcoming";
}

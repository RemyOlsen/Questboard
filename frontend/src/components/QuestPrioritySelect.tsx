import styled from "styled-components";
import type { QuestPriority } from "../types/quest";
import Select from "./ui/Select";

interface QuestPrioritySelectProps {
  priority: QuestPriority;
  onChange: (priority: QuestPriority) => void;
  disabled?: boolean;
}

const priorities: QuestPriority[] = ["Low", "Medium", "High", "Urgent"];

export function QuestPrioritySelect({
  priority,
  onChange,
  disabled = false,
}: QuestPrioritySelectProps) {
  return (
    <PrioritySelect
      $priority={priority}
      value={priority}
      disabled={disabled}
      aria-label='Quest priority'
      onChange={(event) => onChange(event.target.value as QuestPriority)}
    >
      {priorities.map((value) => (
        <option key={value} value={value}>
          {value}
        </option>
      ))}
    </PrioritySelect>
  );
}

const PrioritySelect = styled(Select)<{ $priority: QuestPriority }>`
  width: fit-content;
  max-width: 100%;

  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

  color: ${({ theme, $priority }) => {
    switch ($priority) {
      case "Low":
        return theme.colors.textMuted;
      case "Medium":
        return theme.colors.info;
      case "High":
        return theme.colors.warning;
      case "Urgent":
        return theme.colors.danger;
    }
  }};

  & > option {
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
  }
`;

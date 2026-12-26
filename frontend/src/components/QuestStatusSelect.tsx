import styled from "styled-components";
import type { QuestStatus } from "../types/quest";
import Select from "./ui/Select";

interface QuestStatusSelectProps {
  status: QuestStatus;
  onChange: (status: QuestStatus) => void;
  disabled?: boolean;
}

const statusLabels: Record<QuestStatus, string> = {
  Todo: "To Do",
  InProgress: "In Progress",
  Completed: "Completed",
  Archived: "Archived",
};

export function QuestStatusSelect({
  status,
  onChange,
  disabled = false,
}: QuestStatusSelectProps) {
  return (
    <StatusSelect
      $status={status}
      value={status}
      disabled={disabled}
      aria-label='Quest status'
      onChange={(event) => onChange(event.target.value as QuestStatus)}
    >
      {Object.entries(statusLabels).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </StatusSelect>
  );
}

const StatusSelect = styled(Select)<{ $status: QuestStatus }>`
  width: fit-content;
  max-width: 100%;

  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

  color: ${({ theme, $status }) => {
    switch ($status) {
      case "Todo":
        return theme.colors.primaryHover;
      case "InProgress":
        return theme.colors.info;
      case "Completed":
        return theme.colors.success;
      case "Archived":
        return theme.colors.textMuted;
    }
  }};

  & > option {
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
  }
`;

import styled from "styled-components";
import Input from "./ui/Input";
import { FiX } from "react-icons/fi";
import Button from "./ui/Button";
import type { QuestDeadlineState } from "../utils/questDeadline";

interface QuestDueDateInputProps {
  dueDate: string | null;
  deadlineState: QuestDeadlineState;
  onChange: (dueDate: string | null) => void;
  disabled?: boolean;
}

const deadlineLabels: Partial<Record<QuestDeadlineState, string>> = {
  overdue: "Overdue",
  today: "Due today",
  tomorrow: "Due tomorrow",
};

export function QuestDueDateInput({
  dueDate,
  onChange,
  deadlineState,
  disabled = false,
}: QuestDueDateInputProps) {
  const deadlineLabel = deadlineLabels[deadlineState];

  return (
    <InputContainer>
      <DateInput
        type='date'
        $deadlineState={deadlineState}
        aria-label='Quest due date'
        value={dueDate ?? ""}
        onChange={(event) => onChange(event.target.value || null)}
        onClick={(event) => {
          event.currentTarget.showPicker?.();
        }}
        disabled={disabled}
      />
      {dueDate !== null && (
        <RemoveButton
          type='button'
          aria-label='Remove quest deadline'
          onClick={() => onChange(null)}
          disabled={disabled}
        >
          <FiX aria-hidden='true' />
        </RemoveButton>
      )}
      {deadlineLabel && (
        <DeadlineLabel $deadlineState={deadlineState}>
          {deadlineLabel}
        </DeadlineLabel>
      )}
    </InputContainer>
  );
}

const InputContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  min-width: 0;
  max-width: 100%;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

const DateInput = styled(Input)<{ $deadlineState: QuestDeadlineState }>`
  width: auto;
  font: inherit;
  cursor: pointer;

  color-scheme: dark;

  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};

  background-color: ${({ theme }) => theme.colors.background};

  color: ${({ theme, $deadlineState }) => {
    switch ($deadlineState) {
      case "overdue":
        return theme.colors.danger;

      case "today":
        return theme.colors.warning;

      case "tomorrow":
        return theme.colors.info;

      case "completed":
        return theme.colors.success;

      case "none":
      case "inactive":
        return theme.colors.textMuted;

      default:
        return theme.colors.text;
    }
  }};
`;

const RemoveButton = styled(Button)`
  padding: ${({ theme }) => theme.spacing.xs};

  color: ${({ theme }) => theme.colors.text};

  background-color: transparent;
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};

  & > svg {
    width: 16px;
    height: 16px;
  }

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.danger};
    background-color: ${({ theme }) => theme.colors.surface};
  }
`;

const DeadlineLabel = styled.span<{ $deadlineState: QuestDeadlineState }>`
  color: ${({ theme, $deadlineState }) => {
    switch ($deadlineState) {
      case "overdue":
        return theme.colors.danger;
      case "today":
        return theme.colors.warning;
      case "tomorrow":
        return theme.colors.info;
      default:
        return theme.colors.textMuted;
    }
  }};

  white-space: nowrap;
`;

import styled from "styled-components";
import Input from "./ui/Input";
import { FiX } from "react-icons/fi";
import Button from "./ui/Button";

interface QuestDueDateInputProps {
  dueDate: string | null;
  onChange: (dueDate: string | null) => void;
  disabled?: boolean;
}

export function QuestDueDateInput({
  dueDate,
  onChange,
  disabled = false,
}: QuestDueDateInputProps) {
  return (
    <InputContainer>
      <DateInput
        type='date'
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
    </InputContainer>
  );
}

const InputContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

const DateInput = styled(Input)`
  font: inherit;
  cursor: pointer;

  color-scheme: dark;

  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.background};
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

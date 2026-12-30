import { useId } from "react";
import type { QuestEffortPoints } from "../types/quest";
import styled from "styled-components";
import Button from "./ui/Button";

interface QuestEffortPickerProps {
  value: QuestEffortPoints;
  onChange: (value: QuestEffortPoints) => void;
  disabled?: boolean;
}
type EstimatedEffort = Exclude<QuestEffortPoints, null>;

const effortOptions: {
  value: EstimatedEffort;
  label: string;
}[] = [
  { value: 1, label: "Tiny" },
  { value: 2, label: "Small" },
  { value: 3, label: "Medium" },
  { value: 5, label: "Large" },
  { value: 8, label: "Very Large" },
  { value: 13, label: "Huge" },
  { value: 21, label: "Epic" },
];

export function QuestEffortPicker({
  value,
  onChange,
  disabled = false,
}: QuestEffortPickerProps) {
  const groupName = useId();

  const selectedOption = effortOptions.find((option) => option.value === value);

  return (
    <EffortFieldset disabled={disabled}>
      <legend>Estimated Effort</legend>

      <EffortOptions>
        {effortOptions.map((option) => (
          <EffortOption key={option.value}>
            <EffortInput
              type='radio'
              name={groupName}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              aria-label={`${option.value} — ${option.label}`}
            />
            <Button
              as='span'
              $variant={value === option.value ? "primary" : "secondary"}
            >
              {option.value}
            </Button>
          </EffortOption>
        ))}
      </EffortOptions>

      <p>
        {selectedOption
          ? `${selectedOption.value} - ${selectedOption.label}`
          : "Unestimated"}
      </p>
      <Button
        type='button'
        $variant='ghost'
        onClick={() => onChange(null)}
        disabled={value === null}
      >
        Clear Effort
      </Button>
    </EffortFieldset>
  );
}

const EffortFieldset = styled.fieldset`
  border: none;
  margin: 0;
  padding: 0;
  min-width: 0;
`;

const EffortOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(44px, 1fr));
  gap: ${({ theme }) => theme.spacing.sm};
`;

const EffortInput = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;

  &:focus-visible + span {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  /* grays out and dims the buttons */
  &:disabled + span {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const EffortOption = styled.label`
  position: relative;
  display: grid;
`;

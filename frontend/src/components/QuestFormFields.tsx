import FormField from "./ui/FormField";
import Column from "../styles/layout/Column";
import Input from "./ui/Input";
import Textarea from "./ui/Textarea";
import type { CreateQuestRequest } from "../types/quest";

interface QuestFormFieldProps {
  values: CreateQuestRequest;

  placeholders?: {
    title?: string;
    description?: string;
  };

  onChange: (values: QuestFormFieldProps["values"]) => void;
  disabled?: boolean;
}

export function QuestFormFields({
  values,
  onChange,
  disabled = false,
  placeholders,
}: QuestFormFieldProps) {
  return (
    <Column gap='1rem' align='stretch'>
      <FormField>
        Title:
        <Input
          type='text'
          value={values.title}
          placeholder={placeholders?.title ?? "Enter quest title"}
          onChange={(event) =>
            onChange({
              ...values,
              title: event.target.value,
            })
          }
          disabled={disabled}
          required
        />
      </FormField>

      <FormField>
        Description:
        <Textarea
          value={values.description}
          placeholder={
            placeholders?.description ?? "What do we need to accomplish?"
          }
          onChange={(event) =>
            onChange({
              ...values,
              description: event.target.value,
            })
          }
          disabled={disabled}
        />
      </FormField>

      <FormField>
        XP Reward:
        <Input
          type='number'
          value={values.xpReward}
          onChange={(event) =>
            onChange({
              ...values,
              xpReward: Number(event.target.value),
            })
          }
          disabled={disabled}
          min={1}
          required
        />
      </FormField>
    </Column>
  );
}

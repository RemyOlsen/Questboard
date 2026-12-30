import FormField from "./ui/FormField";
import Column from "../styles/layout/Column";
import Input from "./ui/Input";
import Textarea from "./ui/Textarea";
import type { CreateQuestRequest } from "../types/quest";
import { QuestEffortPicker } from "./QuestEffortPicker";
import { QuestRewardPreview } from "./QuestRewardPreview";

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

      <QuestEffortPicker
        value={values.effortPoints}
        onChange={(effortPoints) =>
          onChange({
            ...values,
            effortPoints,
          })
        }
        disabled={disabled}
      />

      <QuestRewardPreview effortPoints={values.effortPoints} />
    </Column>
  );
}

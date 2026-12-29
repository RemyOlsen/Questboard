import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import { QuestFormFields } from "./QuestFormFields";
import { useCreateQuest } from "../hooks/useCreateQuest";
import type { CreateQuestRequest } from "../types/quest";
import Button from "./ui/Button";
import FormActions from "./ui/FormActions";

interface CreateQuestFormProps {
  onSuccess: () => void;
  onCancel: () => void;
  onPendingChange: (isPending: boolean) => void;
}

export function CreateQuestForm({
  onSuccess,
  onCancel,
  onPendingChange,
}: CreateQuestFormProps) {
  const [createForm, setCreateForm] = useState<CreateQuestRequest>({
    title: "",
    description: "",
    xpReward: 50,
    effortPoints: null,
  });

  const createMutation = useCreateQuest();

  useEffect(() => {
    onPendingChange(createMutation.isPending);
  }, [createMutation.isPending, onPendingChange]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (createMutation.isPending) return;

    createMutation.mutate(createForm, {
      onSuccess,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <QuestFormFields
        values={createForm}
        onChange={setCreateForm}
        disabled={createMutation.isPending}
      />

      <FormActions>
        <Button
          $variant='ghost'
          type='button'
          onClick={onCancel}
          disabled={createMutation.isPending}
        >
          Cancel
        </Button>

        <Button
          $variant='primary'
          type='submit'
          disabled={createMutation.isPending}
        >
          {createMutation.isPending ? "Creating..." : "Create Quest"}
        </Button>
      </FormActions>

      {createMutation.isError && (
        <p role='alert'>{createMutation.error.message}</p>
      )}
    </form>
  );
}

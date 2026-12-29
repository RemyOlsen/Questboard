import { useEffect, useState, type SubmitEvent } from "react";
import type { Quest, UpdateQuestRequest } from "../types/quest";
import { useUpdateQuest } from "../hooks/useUpdateQuest";
import { QuestFormFields } from "./QuestFormFields";
import Button from "./ui/Button";
import FormActions from "./ui/FormActions";

interface EditQuestFormProps {
  quest: Quest;
  onSuccess: () => void;
  onCancel: () => void;
  onPendingChange: (isPending: boolean) => void;
}

export function EditQuestForm({
  quest,
  onSuccess,
  onCancel,
  onPendingChange,
}: EditQuestFormProps) {
  const [editForm, setEditForm] = useState<UpdateQuestRequest>({
    title: quest.title,
    description: quest.description,
    xpReward: quest.xpReward,
    effortPoints: quest.effortPoints,
  });

  const updateMutation = useUpdateQuest(quest.id);

  useEffect(() => {
    onPendingChange(updateMutation.isPending);
  }, [updateMutation.isPending, onPendingChange]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (updateMutation.isPending) return;

    updateMutation.mutate(editForm, {
      onSuccess,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <QuestFormFields
        values={editForm}
        onChange={setEditForm}
        disabled={updateMutation.isPending}
        placeholders={{
          title: quest.title,
          description: quest.description,
        }}
      />

      <FormActions>
        <Button
          $variant='ghost'
          type='button'
          onClick={onCancel}
          disabled={updateMutation.isPending}
        >
          Cancel
        </Button>
        <Button
          $variant='primary'
          type='submit'
          disabled={updateMutation.isPending}
        >
          {updateMutation.isPending ? "Saving..." : "Save Changes"}
        </Button>
      </FormActions>

      {updateMutation.isError && (
        <p role='alert'>{updateMutation.error.message}</p>
      )}
    </form>
  );
}

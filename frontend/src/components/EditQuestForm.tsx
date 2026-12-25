import { useState, type SubmitEvent } from "react";
import type { Quest, UpdateQuestRequest } from "../types/quest";
import { useUpdateQuest } from "../hooks/useUpdateQuest";
import { QuestFormFields } from "./QuestFormFields";
import Button from "./ui/Button";

interface EditQuestFormProps {
  quest: Quest;
  onSuccess: () => void;
}

export function EditQuestForm({ quest, onSuccess }: EditQuestFormProps) {
  const [editForm, setEditForm] = useState<UpdateQuestRequest>({
    title: quest.title,
    description: quest.description,
    xpReward: quest.xpReward,
  });

  const updateMutation = useUpdateQuest(quest.id);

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

      <br />

      <Button
        $variant='primary'
        type='submit'
        disabled={updateMutation.isPending}
      >
        {updateMutation.isPending ? "Saving..." : "Save Changes"}
      </Button>

      {updateMutation.isError && (
        <p role='alert'>{updateMutation.error.message}</p>
      )}
    </form>
  );
}

import { useState } from "react";
import type { SubmitEvent } from "react";
import { QuestFormFields } from "./QuestFormFields";
import { useCreateQuest } from "../hooks/useCreateQuest";
import type { CreateQuestRequest } from "../types/quest";
import Button from "./ui/Button";

interface CreateQuestFormProps {
  onSuccess: () => void;
}

export function CreateQuestForm({ onSuccess }: CreateQuestFormProps) {
  const [createForm, setCreateForm] = useState<CreateQuestRequest>({
    title: "",
    description: "",
    xpReward: 50,
  });

  const createMutation = useCreateQuest();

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

      <br />

      <Button
        $variant='primary'
        type='submit'
        disabled={createMutation.isPending}
      >
        {createMutation.isPending ? "Creating..." : "Create Quest"}
      </Button>

      {createMutation.isError && (
        <p role='alert'>{createMutation.error.message}</p>
      )}
    </form>
  );
}

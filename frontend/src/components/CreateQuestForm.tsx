import { useState } from "react";
import type { SubmitEvent } from "react";
import { QuestFormFields } from "./QuestFormFields";
import { useCreateQuest } from "../hooks/useCreateQuest";
import type { CreateQuestRequest } from "../types/quest";

export function CreateQuestForm() {
  const [createForm, setCreateForm] = useState<CreateQuestRequest>({
    title: "",
    description: "",
    xpReward: 50,
  });

  const createMutation = useCreateQuest();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    createMutation.mutate(createForm, {
      onSuccess: () => {
        setCreateForm;
      },
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Quest</h2>

      <QuestFormFields
        title={createForm.title}
        description={createForm.description}
        xpReward={createForm.xpReward}
        onTitleChange={(value) =>
          setCreateForm((prev) => ({ ...prev, title: value }))
        }
        onDescriptionChange={(value) =>
          setCreateForm((prev) => ({ ...prev, description: value }))
        }
        onXpRewardChange={(value) =>
          setCreateForm((prev) => ({ ...prev, xpReward: value }))
        }
        disabled={createMutation.isPending}
      />

      <br />

      <button type='submit' disabled={createMutation.isPending}>
        {createMutation.isPending ? "Creating..." : "Create Quest"}
      </button>

      {createMutation.isError && <p>{createMutation.error.message}</p>}
    </form>
  );
}

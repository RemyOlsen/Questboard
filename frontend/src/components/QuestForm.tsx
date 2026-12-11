import { useState } from "react";
import type { SubmitEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createQuest } from "../api/quests";
import { QuestFormFields } from "./QuestFormFields";

export function QuestForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [xpReward, setXpReward] = useState(50);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createQuest,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["quests"],
      });

      setTitle("");
      setDescription("");
      setXpReward(50);
    },
  });

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    mutation.mutate({
      title,
      description,
      xpReward,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Quest</h2>

      <QuestFormFields
        title={title}
        description={description}
        xpReward={xpReward}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
        onXpRewardChange={setXpReward}
        disabled={mutation.isPending}
      />

      <br />

      <button type='submit' disabled={mutation.isPending}>
        {mutation.isPending ? "Creating..." : "Create Quest"}
      </button>

      {mutation.isError && <p>{mutation.error.message}</p>}
    </form>
  );
}

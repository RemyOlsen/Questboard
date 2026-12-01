import styled from "styled-components";
import type { Quest, UpdateQuestRequest } from "../types/quest";
import Column from "../styles/layout/Column";
import Row from "../styles/layout/Row";
import { useState, type SubmitEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteQuest, updateQuest } from "../api/quests";

interface QuestCardProps {
  quest: Quest;
}

/* Equevalent to:
    export function QuestCard(props: QuestCardProps) {
      const quest = props.quest;
    }
*/
export function QuestCard({ quest }: QuestCardProps) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [titleEdit, setTitleEdit] = useState("");
  const [descriptionEdit, setDescriptionEdit] = useState("");
  const [xpRewardEdit, setXpRewardEdit] = useState(0);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteQuest,
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });

  const mutationEdit = useMutation({
    mutationFn: (updatedQuest: UpdateQuestRequest) =>
      updateQuest(quest.id, updatedQuest),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["quests"],
      });

      setIsEditing(false);
    },
  });

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isEditing || mutationEdit.isPending) return;

    mutationEdit.mutate({
      title: titleEdit,
      description: descriptionEdit,
      xpReward: xpRewardEdit,
    });
  }

  return (
    <CardContainer>
      <form onSubmit={handleSubmit}>
        <Row justify='space-between'>
          {!isEditing ? (
            <h2>{quest.title}</h2>
          ) : (
            <>
              <label>
                Title
                <br />
                <input
                  type='text'
                  value={titleEdit}
                  onChange={(event) => setTitleEdit(event.target.value)}
                  placeholder={quest.title}
                  disabled={mutationEdit.isPending}
                  required
                />
              </label>
            </>
          )}

          <h3>#{quest.id}</h3>
        </Row>
        <Row justify='space-between'>
          <Column align='flex-start'>
            {!isEditing ? (
              <>
                <p>{quest.description}</p>
                <span>+{quest.xpReward} XP</span>
              </>
            ) : (
              <>
                <label>
                  Description
                  <br />
                  <textarea
                    value={descriptionEdit}
                    onChange={(event) => setDescriptionEdit(event.target.value)}
                    placeholder={quest.description}
                    disabled={mutationEdit.isPending}
                  />
                </label>
                <label>
                  XP:
                  <br />
                  <input
                    type='number'
                    value={xpRewardEdit}
                    onChange={(event) =>
                      setXpRewardEdit(Number(event.target.value))
                    }
                    placeholder={quest.xpReward.toString()}
                    min={1}
                    disabled={mutationEdit.isPending}
                    required
                  />
                </label>
              </>
            )}
          </Column>

          {/* Buttons */}
          <Column gap='1rem' align='flex-end'>
            <Row>
              {!isEditing ? (
                <button
                  key='edit'
                  type='button'
                  disabled={
                    mutationEdit.isPending ||
                    mutation.isPending ||
                    isConfirmingDelete
                  }
                  onClick={() => {
                    mutationEdit.reset();
                    setIsEditing(true);
                    setTitleEdit(quest.title);
                    setDescriptionEdit(quest.description);
                    setXpRewardEdit(quest.xpReward);
                  }}
                >
                  Edit
                </button>
              ) : (
                <>
                  <button
                    key='save'
                    type='submit'
                    disabled={mutationEdit.isPending}
                  >
                    {mutationEdit.isPending ? "Saving..." : "Save"}
                  </button>

                  <button
                    key='cancel'
                    type='button'
                    disabled={mutationEdit.isPending}
                    onClick={() => {
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </button>
                </>
              )}
            </Row>
            <Row>
              {!isConfirmingDelete ? (
                <button
                  type='button'
                  onClick={() => {
                    mutation.reset();
                    setIsConfirmingDelete(true);
                  }}
                  disabled={
                    mutation.isPending || mutationEdit.isPending || isEditing
                  }
                >
                  {mutation.isPending ? "Deleting..." : "Delete"}
                </button>
              ) : (
                <>
                  <button
                    type='button'
                    onClick={() => {
                      mutation.mutate(quest.id);
                      setIsConfirmingDelete(false);
                    }}
                    disabled={
                      mutation.isPending || mutationEdit.isPending || isEditing
                    }
                  >
                    Yes
                  </button>
                  <button
                    type='button'
                    onClick={() => setIsConfirmingDelete(false)}
                    disabled={mutation.isPending}
                  >
                    No
                  </button>
                </>
              )}
            </Row>
          </Column>
        </Row>
      </form>
      <ErrorMessage role='alert'>
        {mutation.isError && mutation.error.message}
        {mutationEdit.isError && mutationEdit.error.message}
      </ErrorMessage>
    </CardContainer>
  );
}

const CardContainer = styled.article`
  text-align: left;
  width: 32rem;
  background: #30253a;
  border: 1px solid #444;
  border-radius: 8px;
  padding: 20px;

  h2 {
    margin-top: 0;
    margin-right: auto;
  }

  h3 {
    margin-top: 0;
  }

  span {
    color: #a78bfa;
    font-weight: bold;
    margin-right: auto;
  }
`;

const ErrorMessage = styled.div`
  min-height: 1.25rem;
  font-size: 0.875rem;
  color: #f87171;
`;

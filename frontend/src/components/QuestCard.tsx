import styled from "styled-components";
import type { Quest, UpdateQuestRequest } from "../types/quest";
import Column from "../styles/layout/Column";
import Row from "../styles/layout/Row";
import { QuestFormFields } from "./QuestFormFields";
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

type QuestCardMode = "view" | "edit" | "delete";

export function QuestCard({ quest }: QuestCardProps) {
  const [mode, setMode] = useState<QuestCardMode>("view");

  const isEditing = mode === "edit";
  const isConfirmingDelete = mode === "delete";

  const [editForm, setEditForm] = useState<UpdateQuestRequest>({
    title: quest.title,
    description: quest.description,
    xpReward: quest.xpReward,
  });

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteQuest,
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["quests"],
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (updatedQuest: UpdateQuestRequest) =>
      updateQuest(quest.id, updatedQuest),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["quests"],
      });

      setMode("view");
    },
  });

  const isBusy = deleteMutation.isPending || updateMutation.isPending;

  // Fills the inputs with the values
  function handleStartEdit() {
    updateMutation.reset();

    setEditForm({
      title: quest.title,
      description: quest.description,
      xpReward: quest.xpReward,
    });

    setMode("edit");
  }

  // Press the delete button
  function handleStartDelete() {
    deleteMutation.reset();
    setMode("delete");
  }

  // Pressing Yes
  function handleConfirmDelete() {
    deleteMutation.mutate(quest.id);
    setMode("view");
  }

  // Pressing Cancel / No
  function handleCancel() {
    setMode("view");
  }

  // Submitting the edits
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setMode("view");

    if (!isEditing || isBusy) return;

    updateMutation.mutate(editForm);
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
                  value={editForm.title}
                  onChange={(event) =>
                    setEditForm((prev) => ({
                      ...prev,
                      title: event.target.value,
                    }))
                  }
                  placeholder={quest.title}
                  disabled={isBusy}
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
                    value={editForm.description}
                    onChange={(event) =>
                      setEditForm((prev) => ({
                        ...prev,
                        description: event.target.value,
                      }))
                    }
                    placeholder={quest.description}
                    disabled={isBusy}
                  />
                </label>
                <label>
                  XP:
                  <br />
                  <input
                    type='number'
                    value={editForm.xpReward}
                    onChange={(event) =>
                      setEditForm((prev) => ({
                        ...prev,
                        xpReward: Number(event.target.value),
                      }))
                    }
                    placeholder={quest.xpReward.toString()}
                    min={1}
                    disabled={isBusy}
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
                  disabled={isConfirmingDelete}
                  onClick={handleStartEdit}
                >
                  Edit
                </button>
              ) : (
                <>
                  <button key='save' type='submit' disabled={isBusy}>
                    {isBusy ? "Saving..." : "Save"}
                  </button>

                  <button
                    key='cancel'
                    type='button'
                    disabled={isBusy}
                    onClick={handleCancel}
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
                  onClick={handleStartDelete}
                  disabled={isBusy || isEditing}
                >
                  {isBusy ? "Deleting..." : "Delete"}
                </button>
              ) : (
                <>
                  <button
                    type='button'
                    onClick={handleConfirmDelete}
                    disabled={isBusy}
                  >
                    Yes
                  </button>
                  <button
                    type='button'
                    onClick={handleCancel}
                    disabled={isBusy}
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
        {deleteMutation.isError && deleteMutation.error.message}
        {updateMutation.isError && updateMutation.error.message}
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

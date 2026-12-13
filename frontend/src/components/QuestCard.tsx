import styled from "styled-components";
import type { Quest } from "../types/quest";
import Column from "../styles/layout/Column";
import Row from "../styles/layout/Row";
import { useState } from "react";
import { useUpdateQuest } from "../hooks/useUpdateQuest";
import { useDeleteQuest } from "../hooks/useDeleteQuest";
import { Modal } from "./ui/Modal";
import { EditQuestForm } from "./EditQuestForm";

interface QuestCardProps {
  quest: Quest;
}
type QuestCardMode = "view" | "edit" | "delete";

export function QuestCard({ quest }: QuestCardProps) {
  const [mode, setMode] = useState<QuestCardMode>("view");
  const isEditing = mode === "edit";
  const isConfirmingDelete = mode === "delete";

  //# Hooks
  const deleteMutation = useDeleteQuest();

  const isBusy = deleteMutation.isPending;

  //# Handlers

  function handleOpenEdit() {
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

  return (
    <CardContainer>
      <Row justify='space-between'>
        <h2>{quest.title}</h2>
        <h3>#{quest.id}</h3>
      </Row>
      <Row justify='space-between'>
        <Column align='flex-start'>
          <>
            <p>{quest.description}</p>
            <span>+{quest.xpReward} XP</span>
          </>
        </Column>

        {/* Buttons */}
        <Column gap='1rem' align='flex-end'>
          <Row>
            <>
              <button
                onClick={handleOpenEdit}
                disabled={isBusy || isConfirmingDelete}
              >
                Edit
              </button>
            </>
          </Row>
          <Row>
            {!isConfirmingDelete ? (
              <button
                type='button'
                onClick={handleStartDelete}
                disabled={isBusy || isEditing}
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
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
                <button type='button' onClick={handleCancel} disabled={isBusy}>
                  No
                </button>
              </>
            )}
          </Row>
        </Column>
      </Row>
      <ErrorMessage role='alert'>
        {deleteMutation.isError && deleteMutation.error.message}
      </ErrorMessage>
      <Modal
        isOpen={isEditing}
        onClose={handleCancel}
        title={`Editing: #${quest.id} - ${quest.title}`}
      >
        {isEditing && <EditQuestForm quest={quest} onSuccess={handleCancel} />}
      </Modal>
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

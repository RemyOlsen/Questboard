import styled from "styled-components";
import type { Quest } from "../types/quest";
import Column from "../styles/layout/Column";
import Row from "../styles/layout/Row";
import { useState } from "react";
import { useDeleteQuest } from "../hooks/useDeleteQuest";
import { Modal } from "./ui/Modal";
import { EditQuestForm } from "./EditQuestForm";
import Button from "./ui/Button";

interface QuestCardProps {
  quest: Quest;
}
type QuestCardMode = "view" | "edit" | "delete";

export function QuestCard({ quest }: QuestCardProps) {
  const [mode, setMode] = useState<QuestCardMode>("view");
  const isEditing = mode === "edit";
  const isConfirmingDelete = mode === "delete";
  const [isUpdatePending, setIsUpdatePending] = useState(false);

  //# Hooks
  const deleteMutation = useDeleteQuest();

  const isBusy = deleteMutation.isPending;

  //# Handlers

  function handleOpenEdit() {
    setIsUpdatePending(false);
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
    setIsUpdatePending(false);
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
              <Button
                $variant='secondary'
                onClick={handleOpenEdit}
                disabled={isBusy || isConfirmingDelete}
              >
                Edit
              </Button>
            </>
          </Row>
          <Row>
            {!isConfirmingDelete ? (
              <Button
                $variant='ghost'
                type='button'
                onClick={handleStartDelete}
                disabled={isBusy || isEditing}
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
              </Button>
            ) : (
              <>
                <Button
                  $variant='danger'
                  type='button'
                  onClick={handleConfirmDelete}
                  disabled={isBusy}
                >
                  Confirm
                </Button>
                <Button
                  $variant='ghost'
                  type='button'
                  onClick={handleCancel}
                  disabled={isBusy}
                >
                  Cancel
                </Button>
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
        preventClose={isUpdatePending}
        title='Edit Quest'
      >
        {isEditing && (
          <EditQuestForm
            quest={quest}
            onSuccess={handleCancel}
            onCancel={handleCancel}
            onPendingChange={setIsUpdatePending}
          />
        )}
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

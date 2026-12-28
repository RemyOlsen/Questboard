import styled from "styled-components";
import type { Quest, QuestPriority, QuestStatus } from "../types/quest";
import { useState } from "react";
import { useDeleteQuest } from "../hooks/useDeleteQuest";
import { useUpdateQuestStatus } from "../hooks/useUpdateQuestStatus";
import { QuestStatusSelect } from "./QuestStatusSelect";
import { Modal } from "./ui/Modal";
import { EditQuestForm } from "./EditQuestForm";
import Button from "./ui/Button";

import { FiFileText, FiZap } from "react-icons/fi";
import { QuestPrioritySelect } from "./QuestPrioritySelect";
import { useUpdateQuestPriority } from "../hooks/useUpdateQuestPriority";
import { useUpdateQuestDueDate } from "../hooks/useUpdateQuestDueDate";
import { QuestDueDateInput } from "./QuestDueDateInput";
import { getQuestDeadlineState } from "../utils/questDeadline";

interface QuestListItemProps {
  quest: Quest;
}
type QuestListItemMode = "view" | "edit" | "delete";

export function QuestListItem({ quest }: QuestListItemProps) {
  const [mode, setMode] = useState<QuestListItemMode>("view");
  const isEditing = mode === "edit";
  const isConfirmingDelete = mode === "delete";
  const [isUpdatePending, setIsUpdatePending] = useState(false);

  //# Hooks
  const deleteMutation = useDeleteQuest();
  const statusMutation = useUpdateQuestStatus(quest.id);
  const priorityMutation = useUpdateQuestPriority(quest.id);
  const dueDateMutation = useUpdateQuestDueDate(quest.id);

  const isBusy =
    deleteMutation.isPending ||
    statusMutation.isPending ||
    priorityMutation.isPending ||
    dueDateMutation.isPending;

  const deadlineState = getQuestDeadlineState(quest.dueDate, quest.status);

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

  function handleStatusChange(status: QuestStatus) {
    // Guard that prevents updating status while attempting to edit, delete or process another mutation
    if (isBusy || mode !== "view" || status === quest.status) {
      return;
    }

    statusMutation.mutate({ status });
  }

  function handlePriorityChange(priority: QuestPriority) {
    if (isBusy || mode !== "view" || priority === quest.priority) {
      return;
    }

    priorityMutation.mutate({ priority });
  }

  function handleDueDateChange(dueDate: string | null) {
    if (isBusy || mode !== "view" || dueDate === quest.dueDate) {
      return;
    }

    dueDateMutation.mutate({ dueDate });
  }

  return (
    <ItemContainer>
      <ItemContent>
        <QuestIcon>
          <FiFileText aria-hidden='true' />
        </QuestIcon>
        <QuestDetails>
          <QuestHeading>
            <QuestTitle>{quest.title}</QuestTitle>
            <QuestId>#{quest.id}</QuestId>
          </QuestHeading>

          {quest.description && (
            <QuestDescription>{quest.description}</QuestDescription>
          )}
          <QuestMetadata>
            <QuestStatusSelect
              status={quest.status}
              onChange={handleStatusChange}
              disabled={isBusy || mode !== "view"}
            />

            <QuestPrioritySelect
              priority={quest.priority}
              onChange={handlePriorityChange}
              disabled={isBusy || mode !== "view"}
            />
            <QuestDueDateInput
              dueDate={quest.dueDate}
              deadlineState={deadlineState}
              onChange={handleDueDateChange}
              disabled={isBusy || mode !== "view"}
            />

            {statusMutation.isPending && (
              <StatusMessage role='status'>Updating status...</StatusMessage>
            )}
            {priorityMutation.isPending && (
              <StatusMessage role='status'>Updating priority...</StatusMessage>
            )}
            {dueDateMutation.isPending && (
              <StatusMessage role='status'>Updating due date...</StatusMessage>
            )}
          </QuestMetadata>
        </QuestDetails>

        <QuestReward>
          <FiZap aria-hidden='true' />
          {quest.xpReward} XP
        </QuestReward>

        {/* Buttons */}
        <QuestActions>
          <Button
            $variant='secondary'
            type='button'
            onClick={handleOpenEdit}
            disabled={isBusy || isConfirmingDelete}
          >
            Edit
          </Button>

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
        </QuestActions>
      </ItemContent>

      {deleteMutation.isError && (
        <ErrorMessage role='alert'>{deleteMutation.error.message}</ErrorMessage>
      )}
      {statusMutation.isError && (
        <ErrorMessage role='alert'>{statusMutation.error.message}</ErrorMessage>
      )}
      {priorityMutation.isError && (
        <ErrorMessage role='alert'>
          {priorityMutation.error.message}
        </ErrorMessage>
      )}
      {dueDateMutation.isError && (
        <ErrorMessage role='alert'>
          {dueDateMutation.error.message}
        </ErrorMessage>
      )}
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
    </ItemContainer>
  );
}

// Layout Containers
const ItemContainer = styled.article`
  padding: ${({ theme }) => theme.spacing.md};

  transition: background-color 150ms;

  &:hover {
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
  }

  & + & {
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const ItemContent = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr);

    align-items: start;
  }
`;

const QuestMetadata = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const QuestIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 40px;
  height: 40px;

  background-color: ${({ theme }) => theme.colors.surfaceElevated};
  color: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.md};

  font-size: 20px;
`;

// Quest information
const QuestDetails = styled.div`
  flex: 1;
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const QuestHeading = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const QuestTitle = styled.h3`
  margin: 0;

  font-size: ${({ theme }) => theme.typography.fontSize.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};

  overflow-wrap: anywhere;
`;

const QuestId = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`;

const QuestDescription = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  line-height: 1.5;

  overflow-wrap: anywhere;
`;

// Rewards, actions and errors

const QuestReward = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};

  color: ${({ theme }) => theme.colors.xp};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};

  white-space: nowrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-column: 2;
  }
`;

const QuestActions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-column: 2;
    justify-content: flex-end;
  }
`;

const ErrorMessage = styled.div`
  margin-top: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.danger};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

const StatusMessage = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`;

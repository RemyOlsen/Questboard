import styled from "styled-components";
import type { Quest, QuestPriority, QuestStatus } from "../types/quest";
import { useState } from "react";
import { useDeleteQuest } from "../hooks/useDeleteQuest";
import { useUpdateQuestStatus } from "../hooks/useUpdateQuestStatus";
import { QuestStatusSelect } from "./QuestStatusSelect";
import { Modal } from "./ui/Modal";
import { EditQuestForm } from "./EditQuestForm";
import Button from "./ui/Button";

import { QuestPrioritySelect } from "./QuestPrioritySelect";
import { useUpdateQuestPriority } from "../hooks/useUpdateQuestPriority";
import { useUpdateQuestDueDate } from "../hooks/useUpdateQuestDueDate";
import { QuestDueDateInput } from "./QuestDueDateInput";
import { getQuestDeadlineState } from "../utils/questDeadline";
import {
  LuBackpack,
  LuCoins,
  LuFileText,
  LuLayers,
  LuSparkles,
} from "react-icons/lu";

interface QuestListItemProps {
  quest: Quest;
}

type QuestListItemMode = "view" | "edit" | "delete";

type RewardColor = "xp" | "gold" | "success";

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
          <LuFileText aria-hidden='true' />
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
            <QuestEffort
              title={
                quest.effortPoints === null
                  ? "Unestimated effort"
                  : `Estimated effort: ${quest.effortPoints} points`
              }
            >
              <LuLayers aria-hidden='true' />
              {quest.effortPoints ?? "—"}
            </QuestEffort>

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

        <QuestRewards
          aria-label={`Reward preview: ${quest.rewardPreview.adventurerXp} Adventurer XP, ${quest.rewardPreview.gold} Gold, ${quest.rewardPreview.supplies} Supplies`}
          role='group'
        >
          <RewardItem title='Adventurer XP' $color='xp'>
            <span
              aria-label={`${quest.rewardPreview.adventurerXp} Adventurer XP`}
            >
              {quest.rewardPreview.adventurerXp}
            </span>
            <LuSparkles aria-hidden='true' />
          </RewardItem>

          <RewardItem title='Gold' $color='gold'>
            <span aria-label={`${quest.rewardPreview.gold} Gold`}>
              {quest.rewardPreview.gold}
            </span>
            <LuCoins aria-hidden='true' />
          </RewardItem>

          <RewardItem title='Supplies' $color='success'>
            <span aria-label={`${quest.rewardPreview.supplies} Supplies`}>
              {quest.rewardPreview.supplies}
            </span>
            <LuBackpack aria-hidden='true' />
          </RewardItem>
        </QuestRewards>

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
  container-type: inline-size;
  container-name: quest-item;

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

  /* Switch layouts before the quest details become cramped*/
  @container quest-item (width < 800px) {
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr) auto;
    align-items: start;
  }

  @container quest-item (width < 440px) {
    grid-template-columns: 40px minmax(0, 1fr);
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

  @container quest-item (width < 800px) {
    grid-column: 2 / -1;
  }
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

const QuestEffort = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};

  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};

  white-space: nowrap;
`;

// Rewards, actions and errors

const QuestRewards = styled.div`
  display: grid;

  /* Reserving consistent space for each reward type. */
  grid-template-columns: 2.5rem 2.5rem 2rem;

  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  flex-shrink: 0;

  @container quest-item (width < 800px) {
    grid-column: 1 / 3;
    align-self: center;
  }

  @container quest-item (width < 440px) {
    grid-column: 1 / -1;
  }
`;

const RewardItem = styled.div<{
  $color: RewardColor;
}>`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.xs};

  color: ${({ theme, $color }) => theme.colors[$color]};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

  white-space: nowrap;
  font-variant-numeric: tabular-nums;

  svg {
    flex-shrink: 0;
  }
`;

const QuestActions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};

  @container quest-item (width < 800px) {
    grid-column: 3;
    justify-content: flex-end;
  }

  @container quest-item (width < 440px) {
    grid-column: 1 / -1;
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

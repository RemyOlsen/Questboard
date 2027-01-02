import { useState } from "react";
import styled from "styled-components";
import { createFileRoute } from "@tanstack/react-router";
import { useQuests } from "../hooks/useQuests";

import Column from "../styles/layout/Column";
import { CreateQuestForm } from "../components/CreateQuestForm";
import { QuestListItem } from "../components/QuestListItem";
import { Modal } from "../components/ui/Modal";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import { getQuestStats } from "../utils/questStats";

import {
  LuScrollText,
  LuClipboardList,
  LuClock,
  LuCircleCheckBig,
  LuCalendarClock,
  LuLayers,
  LuSparkles,
  LuPlus,
} from "react-icons/lu";
import { QuestXpDistribution } from "../components/QuestXpDistribution";

export const Route = createFileRoute("/quests")({
  component: RouteComponent,
});

function RouteComponent() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCreatePending, setIsCreatePending] = useState(false);

  const { data: quests, isPending, isError, error, refetch } = useQuests();

  if (isPending) {
    return (
      <Column gap='24px' align='stretch'>
        <PageHeader
          title='My Quests'
          description='Looking through your quest log.'
        />
        <p> Loading quests...</p>
      </Column>
    );
  }

  if (isError) {
    return (
      <Column gap='24px' align='stretch'>
        <PageHeader
          title='My Quests'
          description='Your quests are in another castle.'
        />
        <p role='alert'> Unable to load quests: {error.message}</p>

        <div>
          <Button $variant='secondary' type='button' onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      </Column>
    );
  }

  function handleOpenCreate() {
    setIsCreatePending(false);
    setIsCreateModalOpen(true);
  }

  function handleCloseCreate() {
    setIsCreatePending(false);
    setIsCreateModalOpen(false);
  }

  const {
    totalQuests,
    activeQuests,
    inProgressQuests,
    completedQuests,
    overdueQuests,
    remainingEffort,
    unestimatedQuests,
    availableXp,
    inProgressXp,
    completedXp,
    potentialXp,
  } = getQuestStats(quests);

  return (
    <Column gap='24px' align='stretch'>
      <PageHeader
        title='My Quests'
        description='Manage your tasks and make progress.'
        actions={
          <Button $variant='primary' type='button' onClick={handleOpenCreate}>
            <LuPlus />
            Add Quest
          </Button>
        }
      />
      <StatsGrid>
        <StatCard
          label={activeQuests === 1 ? "Active Quest" : "Active Quests"}
          value={activeQuests}
          icon={<LuClipboardList />}
        />
        <StatCard
          label='In Progress'
          value={inProgressQuests}
          icon={<LuClock />}
          iconColor='info'
        />
        <StatCard
          label='Completed'
          value={completedQuests}
          icon={<LuCircleCheckBig />}
          iconColor='success'
        />
        <StatCard
          label='Overdue'
          value={overdueQuests}
          icon={<LuCalendarClock />}
          iconColor={overdueQuests > 0 ? "danger" : "textMuted"}
          valueColor={overdueQuests > 0 ? "text" : "textMuted"}
        />
        <StatCard
          label='Remaining Effort'
          value={remainingEffort}
          icon={<LuLayers />}
          iconColor='text'
        />
        <StatCard
          label='Potential XP'
          value={potentialXp}
          icon={<LuSparkles />}
          iconColor='xp'
        />
      </StatsGrid>

      {unestimatedQuests > 0 && (
        <PanelDescription>
          Remaining effort excludes {unestimatedQuests} unestimated{" "}
          {unestimatedQuests === 1 ? "quest" : "quests"}.
        </PanelDescription>
      )}

      <QuestXpDistribution
        availableXp={availableXp}
        inProgressXp={inProgressXp}
        completedXp={completedXp}
      />

      <Modal
        isOpen={isCreateModalOpen}
        onClose={handleCloseCreate}
        preventClose={isCreatePending}
        title='Create Quest'
      >
        {/* Conditional rendering to unmount CreateQuestForm,
          removes filled fields when modal is closed */}
        {isCreateModalOpen && (
          <CreateQuestForm
            onSuccess={handleCloseCreate}
            onCancel={handleCloseCreate}
            onPendingChange={setIsCreatePending}
          />
        )}
      </Modal>
      <QuestList>
        <QuestListHeader>
          <QuestListTitle>All Quests</QuestListTitle>
          <QuestCount>{totalQuests}</QuestCount>
        </QuestListHeader>

        {quests.length === 0 ? (
          <EmptyState>
            <EmptyStateIcon>
              <LuScrollText aria-hidden='true' />
            </EmptyStateIcon>

            <EmptyStateTitle>Your adventure awaits</EmptyStateTitle>

            <EmptyStateDescription>
              Create your first quest and start making progress.
            </EmptyStateDescription>

            <Button type='button' onClick={handleOpenCreate}>
              <LuPlus />
              Create your first quest
            </Button>
          </EmptyState>
        ) : (
          quests.map((quest) => <QuestListItem key={quest.id} quest={quest} />)
        )}
      </QuestList>
    </Column>
  );
}

const PanelDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  line-height: 1.5;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

const QuestList = styled.section`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

const QuestListHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const QuestListTitle = styled.h2`
  margin: 0;

  font-size: ${({ theme }) => theme.typography.fontSize.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

const QuestCount = styled.span`
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};

  background-color: ${({ theme }) => theme.colors.surfaceElevated};
  color: ${({ theme }) => theme.colors.textMuted};
  border-radius: ${({ theme }) => theme.radius.full};

  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.xl};
`;

const EmptyStateIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 80px;
  height: 80px;

  background-color: ${({ theme }) => theme.colors.surfaceElevated};
  border-radius: ${({ theme }) => theme.radius.full};
  color: ${({ theme }) => theme.colors.primary};

  font-size: 38px;
`;

const EmptyStateTitle = styled.h3`
  margin: 0;

  font-size: ${({ theme }) => theme.typography.fontSize.lg};
`;

const EmptyStateDescription = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  line-height: 1.5;
`;

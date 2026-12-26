import { useState } from "react";
import styled from "styled-components";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchQuests } from "../api/quests";
import Column from "../styles/layout/Column";
import { CreateQuestForm } from "../components/CreateQuestForm";
import { QuestCard } from "../components/QuestCard";
import { Modal } from "../components/ui/Modal";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import { FiPlus, FiList, FiZap } from "react-icons/fi";

export const Route = createFileRoute("/quests")({
  component: RouteComponent,
});

function RouteComponent() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCreatePending, setIsCreatePending] = useState(false);

  const {
    data: quests,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["quests"],
    queryFn: fetchQuests,
  });

  if (isPending) {
    return <p> Loading Quests...</p>;
  }

  if (isError) {
    console.error("Error fetching quests:", error);
    return <p> Error: {error.message}</p>;
  }

  const totalQuests = quests.length;
  const totalXp = quests.reduce((total, quests) => total + quests.xpReward, 0);

  return (
    <Column gap='24px' align='stretch'>
      <PageHeader
        title='My Quests'
        description='Manage your tasks and make progress.'
        actions={
          <Button
            $variant='primary'
            type='button'
            onClick={() => setIsCreateModalOpen(true)}
          >
            <FiPlus />
            Add Quest
          </Button>
        }
      />
      <StatsGrid>
        <StatCard label='Total quests' value={totalQuests} icon={<FiList />} />
        <StatCard label='Potential XP' value={totalXp} icon={<FiZap />} />
      </StatsGrid>

      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        preventClose={isCreatePending}
        title='Create Quest'
      >
        {/* Conditional rendering to unmount CreateQuestForm,
          removes filled fields when modal is closed */}
        {isCreateModalOpen && (
          <CreateQuestForm
            onSuccess={() => setIsCreateModalOpen(false)}
            onCancel={() => setIsCreateModalOpen(false)}
            onPendingChange={setIsCreatePending}
          />
        )}
      </Modal>

      {quests.map((quest) => (
        <QuestCard key={quest.id} quest={quest} />
      ))}
    </Column>
  );
}

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

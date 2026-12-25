import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchQuests } from "../api/quests";
import Column from "../styles/layout/Column";
import { CreateQuestForm } from "../components/CreateQuestForm";
import { QuestCard } from "../components/QuestCard";
import { Modal } from "../components/ui/Modal";
import Button from "../components/ui/Button";

import { FiPlus } from "react-icons/fi";

export const Route = createFileRoute("/test")({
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

  return (
    <Column gap='2rem' align='center' justify='center'>
      <h1>Test Quests</h1>

      <Button
        $variant='primary'
        type='button'
        onClick={() => setIsCreateModalOpen(true)}
      >
        <FiPlus />
        Add Quest
      </Button>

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

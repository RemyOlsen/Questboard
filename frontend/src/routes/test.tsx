import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchQuests } from "../api/quests";
import Column from "../styles/layout/Column";
import { CreateQuestForm } from "../components/CreateQuestForm";
import { QuestCard } from "../components/QuestCard";
import { Modal } from "../components/ui/Modal";

export const Route = createFileRoute("/test")({
  component: RouteComponent,
});

function RouteComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      <CreateQuestForm />
      <h1>Test Quests</h1>

      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title='Test Modal'
      >
        <p>Hello World</p>
      </Modal>

      {quests.map((quest) => (
        <QuestCard key={quest.id} quest={quest} />
      ))}
    </Column>
  );
}

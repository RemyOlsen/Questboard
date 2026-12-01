import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchQuests } from "../api/quests";
import Column from "../styles/layout/Column";
import { QuestForm } from "../components/QuestForm";

import { QuestCard } from "../components/QuestCard";

export const Route = createFileRoute("/test")({
  component: RouteComponent,
});

function RouteComponent() {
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
      <QuestForm />
      <h1>Test Quests</h1>

      {quests.map((quest) => (
        <QuestCard key={quest.id} quest={quest} />
      ))}
    </Column>
  );
}

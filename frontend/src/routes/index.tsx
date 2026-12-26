import { createFileRoute, Link } from "@tanstack/react-router";
import styled from "styled-components";
import Column from "../styles/layout/Column";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import { useQuests } from "../hooks/useQuests";

import {
  FiList,
  FiZap,
  FiArrowRight,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";
import { GiCrossedSwords } from "react-icons/gi";
import { getQuestStats } from "../utils/questStats";
import { LuMedal, LuSquareStack } from "react-icons/lu";

export const Route = createFileRoute("/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { data: quests, isPending, isError } = useQuests();

  /*
   * NTS: ?. accesses length only if quests isn't null or undefined.
          ?? 0 provides a fallback if the result is null or undefined.
   */
  const {
    totalQuests,
    inProgressQuests,
    completedQuests,
    potentialXp,
    completedQuestXp,
    totalXp,
  } = getQuestStats(quests ?? []);

  return (
    <Column gap='24px' align='stretch'>
      <PageHeader
        title='Welcome, adventurer.'
        description='Every great adventure begins with a single quest.'
      />
      <DashboardPanel>
        <PanelTitle>Your quest log</PanelTitle>
        <PanelDescription>
          Small steps lead to great achievements.
        </PanelDescription>

        {isPending ? (
          <PanelDescription>Looking through your quest log...</PanelDescription>
        ) : isError ? (
          <PanelDescription role='alert'>
            Unable to load quest statistics.
          </PanelDescription>
        ) : (
          <StatsGrid>
            <StatCard
              label='Total quests'
              value={totalQuests}
              icon={<FiList />}
            />
            <StatCard
              label='In Progress'
              value={inProgressQuests}
              icon={<FiClock />}
              iconColor='info'
            />
            <StatCard
              label='Completed'
              value={completedQuests}
              icon={<FiCheckCircle />}
              iconColor='success'
            />
            <StatCard
              label='Potential XP'
              value={potentialXp}
              icon={<FiZap />}
              iconColor='xp'
            />
            <StatCard
              label='Earned XP'
              value={completedQuestXp}
              icon={<LuMedal />}
              iconColor='gold'
            />
            <StatCard
              label='Total XP'
              value={totalXp}
              icon={<LuSquareStack />}
              iconColor='textMuted'
            />
          </StatsGrid>
        )}

        <QuestLink to='/quests'>
          View quests
          <FiArrowRight aria-hidden='true' />
        </QuestLink>
      </DashboardPanel>

      <DashboardPanel>
        <PanelTitle>
          <GiCrossedSwords aria-hidden='true' />
          Your adventure is just beginning
        </PanelTitle>

        <PanelDescription>
          Character progression, encounters and rewards will become available in
          future updates.
        </PanelDescription>
      </DashboardPanel>
    </Column>
  );
}
const DashboardPanel = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};

  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const PanelTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};

  & > svg {
    color: ${({ theme }) => theme.colors.primary};
    flex-shrink: 0;
  }
`;

const PanelDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  line-height: 1.5;
`;

const StatsGrid = styled.div`
  display: grid;
  width: 100%;

  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));

  gap: ${({ theme }) => theme.spacing.md};
`;

const QuestLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};

  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};

  background-color: ${({ theme }) => theme.colors.primary};

  color: ${({ theme }) => theme.colors.onPrimary};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  text-decoration: none;

  cursor: pointer;
  transition: background-color 150ms ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }
`;

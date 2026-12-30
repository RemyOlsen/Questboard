import type { QuestEffortPoints } from "../types/quest";
import { useQuestRewardPreview } from "../hooks/useQuestRewardPreview";
import styled from "styled-components";
import StatCard from "./ui/StatCard";
import { LuBackpack, LuCoins, LuSparkles } from "react-icons/lu";

interface QuestRewardPreviewProps {
  effortPoints: QuestEffortPoints;
}

export function QuestRewardPreview({ effortPoints }: QuestRewardPreviewProps) {
  const { data, isPending, isError, isSuccess } =
    useQuestRewardPreview(effortPoints);

  return (
    <RewardPanel>
      <p>Estimated Rewards</p>

      <RewardGrid>
        <StatCard
          label='Adventurer XP'
          value={isSuccess ? `+${data.adventurerXp}` : "—"}
          valueColor={isSuccess ? "xp" : "textMuted"}
          icon={<LuSparkles />}
          iconColor='xp'
          responsive
        />
        <StatCard
          label='Gold'
          value={isSuccess ? `+${data.gold}` : "—"}
          valueColor={isSuccess ? "gold" : "textMuted"}
          icon={<LuCoins />}
          iconColor='gold'
          responsive
        />
        <StatCard
          label='Supplies'
          value={isSuccess ? `+${data.supplies}` : "—"}
          valueColor={isSuccess ? "success" : "textMuted"}
          icon={<LuBackpack />}
          iconColor='success'
          responsive
        />
      </RewardGrid>
      <RewardNote role='status'>
        {isPending
          ? "Loading rewards preview..."
          : isError
            ? "Unable to load rewards preview."
            : "Rewards are estimated, not yet awarded."}
      </RewardNote>
    </RewardPanel>
  );
}

const RewardPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};

  /* allows descendant elements to respond to the available width of this container */
  container-type: inline-size;
  container-name: rewards; /* gives us a specific container to reference */
`;

const RewardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr));
  gap: ${({ theme }) => theme.spacing.sm};

  @container rewards (width < 406px) {
    grid-template-columns: 1fr;
  }
`;

const RewardNote = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  min-height: 2.5em;
`;

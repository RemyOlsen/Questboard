import type { ReactNode } from "react";
import styled from "styled-components";

type StatIconColor =
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "xp"
  | "gold"
  | "textMuted";

interface StatCardProps {
  label: string;
  value?: string | number;
  icon?: ReactNode;
  iconColor?: StatIconColor;
}

export default function StatCard({
  label,
  value,
  icon,
  iconColor = "primary",
}: StatCardProps) {
  return (
    <CardContainer>
      {icon && <IconContainer $color={iconColor}>{icon}</IconContainer>}
      <StatValue>{value}</StatValue>
      <StatLabel>{label}</StatLabel>
    </CardContainer>
  );
}

const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const IconContainer = styled.div<{
  $color: StatIconColor;
}>`
  display: flex;
  font-size: 20px;

  color: ${({ theme, $color }) => theme.colors[$color]};
`;

const StatValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

const StatLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

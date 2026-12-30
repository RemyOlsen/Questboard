import type { ReactNode } from "react";
import styled, { css } from "styled-components";

type StatColor =
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "xp"
  | "gold"
  | "text"
  | "textMuted";

interface StatCardProps {
  label: string;
  value?: string | number;
  valueColor?: StatColor;
  icon?: ReactNode;
  iconColor?: StatColor;
  responsive?: boolean;
}

export default function StatCard({
  label,
  valueColor = "text",
  value,
  icon,
  iconColor = "primary",
  responsive = false,
}: StatCardProps) {
  return (
    <CardContainer $responsive={responsive}>
      {icon && <IconContainer $color={iconColor}>{icon}</IconContainer>}
      <StatValue $color={valueColor}>{value}</StatValue>
      <StatLabel>{label}</StatLabel>
    </CardContainer>
  );
}

const IconContainer = styled.div<{
  $color: StatColor;
}>`
  display: flex;
  font-size: 20px;

  color: ${({ theme, $color }) => theme.colors[$color]};
`;

const StatValue = styled.span<{ $color: StatColor }>`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};

  color: ${({ theme, $color }) => theme.colors[$color]};
`;

const StatLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

const CardContainer = styled.div<{ $responsive: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};

  ${({ $responsive, theme }) =>
    $responsive &&
    css`
      @container rewards (width < 406px) {
        flex-direction: row;
        padding: ${theme.spacing.sm};
        text-align: left;

        ${StatLabel} {
          order: 1;
        }

        ${StatValue} {
          order: 2;
          margin-left: auto;
          font-size: ${theme.typography.fontSize.md};
        }
      }
    `}
`;

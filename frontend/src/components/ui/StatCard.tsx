import type { ReactNode } from "react";
import styled from "styled-components";

interface StatCardProps {
  label: string;
  value?: string | number;
  icon?: ReactNode;
}

export default function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <CardContainer>
      {icon && <IconContainer>{icon}</IconContainer>}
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

const IconContainer = styled.div`
  display: flex;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 20px;
`;

const StatValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

const StatLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

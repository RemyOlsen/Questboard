import styled from "styled-components";

export default function Header() {
  return (
    <HeaderContainer>
      <WorkspaceName>Personal Workspace</WorkspaceName>
    </HeaderContainer>
  );
}

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;

  min-height: 64px;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) => theme.colors.sidebar};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const WorkspaceName = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textMuted};
`;

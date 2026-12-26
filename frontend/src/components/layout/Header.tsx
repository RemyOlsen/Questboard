import { useRouterState } from "@tanstack/react-router";
import { FiChevronRight } from "react-icons/fi";
import styled from "styled-components";

export default function Header() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const pageNames: Record<string, string> = {
    "/": "Dashboard",
    "/quests": "Quests",
  };

  const pageName = pageNames[pathname] ?? "Unknown page";

  return (
    <HeaderContainer>
      <Breadcrumbs>
        <WorkspaceName>Personal Workspace</WorkspaceName>

        <FiChevronRight aria-hidden='true' />

        <CurrentPage aria-current='page'>{pageName}</CurrentPage>
      </Breadcrumbs>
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

const Breadcrumbs = styled.nav`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

const CurrentPage = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

const WorkspaceName = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textMuted};
`;

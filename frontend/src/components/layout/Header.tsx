import { useRouterState } from "@tanstack/react-router";
import { FiChevronRight, FiMenu } from "react-icons/fi";
import styled from "styled-components";

interface HeaderProps {
  onOpenSidebar: () => void;
  isSidebarOpen: boolean;
}

export default function Header({ onOpenSidebar, isSidebarOpen }: HeaderProps) {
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
      <MenuButton
        type='button'
        aria-label='Open navigation'
        aria-expanded={isSidebarOpen}
        aria-controls='mobile-navigation'
        onClick={onOpenSidebar}
      >
        <FiMenu aria-hidden='true' />
      </MenuButton>
      <Breadcrumbs>
        <WorkspaceName>Personal Workspace</WorkspaceName>

        <FiChevronRight aria-hidden='true' />

        <CurrentPage aria-current='page'>{pageName}</CurrentPage>
      </Breadcrumbs>
    </HeaderContainer>
  );
}

const MenuButton = styled.button`
  display: none;

  align-items: center;
  justify-content: center;

  width: 40px;
  height: 40px;
  flex-shrink: 0;

  background-color: transparent;
  color: ${({ theme }) => theme.colors.text};

  border: none;
  border-radius: ${({ theme }) => theme.radius.md};

  font-size: 24px;
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: inline-flex;
  }
`;

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  // justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};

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

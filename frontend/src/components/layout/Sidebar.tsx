import styled from "styled-components";
import { Link } from "@tanstack/react-router";
import { FiHome, FiList } from "react-icons/fi";

export default function Sidebar() {
  return (
    <SidebarContainer>
      <Brand>Questboard</Brand>

      <Navigation aria-label='Main navigation'>
        <NavigationLink to='/' activeOptions={{ exact: true }}>
          <FiHome />
          Home
        </NavigationLink>
        <NavigationLink to='/test'>
          <FiList />
          Quests
        </NavigationLink>
      </Navigation>
    </SidebarContainer>
  );
}

const SidebarContainer = styled.aside`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.md};

  background-color: ${({ theme }) => theme.colors.sidebar};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
`;

const Brand = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary};
`;

const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const NavigationLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};

  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.textMuted};
  text-decoration: none;

  transition:
    background-color 150ms,
    color 150ms;

  &:hover {
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
    color: ${({ theme }) => theme.colors.text};
  }

  &[data-status="active"] {
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

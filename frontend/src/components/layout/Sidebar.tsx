import styled from "styled-components";
import { Link } from "@tanstack/react-router";
import { FiHome, FiList } from "react-icons/fi";
import { GiCrossedSwords } from "react-icons/gi";

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <SidebarContainer>
      <Brand>
        <BrandIcon>
          <GiCrossedSwords aria-hidden='true' />
        </BrandIcon>

        <BrandText>
          <BrandName>Questboard</BrandName>
          <BrandSubtitle>Your next adventure</BrandSubtitle>
        </BrandText>
      </Brand>

      <Navigation aria-label='Main navigation'>
        <NavigationGroup>
          <NavigationHeading>Workspace</NavigationHeading>

          <NavigationLink
            to='/'
            activeOptions={{ exact: true }}
            onClick={onNavigate}
          >
            <FiHome aria-hidden='true' />
            Dashboard
          </NavigationLink>

          <NavigationLink to='/quests' onClick={onNavigate}>
            <FiList aria-hidden='true' />
            Quests
          </NavigationLink>
        </NavigationGroup>
      </Navigation>
    </SidebarContainer>
  );
}

const SidebarContainer = styled.aside`
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.md};

  background-color: ${({ theme }) => theme.colors.sidebar};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const BrandIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 40px;
  height: 40px;

  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  border-radius: ${({ theme }) => theme.radius.lg};

  font-size: 24px;
`;

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
`;

const BrandName = styled.span`
  // color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

const BrandSubtitle = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const NavigationGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const NavigationHeading = styled.h2`
  margin: 0;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};

  text-transform: uppercase;
  letter-spacing: 0.08em;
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

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  & > svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }
`;

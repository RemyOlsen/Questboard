import { useState, useEffect, type ReactNode } from "react";
import styled from "styled-components";
import { useTheme } from "styled-components";
import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileNavigation from "./MobileNavigation";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const theme = useTheme();

  function handleOpenSidebar() {
    setIsSidebarOpen(true);
  }

  function handleCloseSidebar() {
    setIsSidebarOpen(false);
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(max-width: ${theme.breakpoints.mobile})`,
    );

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (!event.matches) {
        setIsSidebarOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [theme.breakpoints.mobile]);

  return (
    <LayoutContainer>
      <DesktopSidebar>
        <Sidebar />
      </DesktopSidebar>
      <MainContainer>
        <Header
          onOpenSidebar={handleOpenSidebar}
          isSidebarOpen={isSidebarOpen}
        />
        <PageContent>{children}</PageContent>
      </MainContainer>
      <MobileNavigation isOpen={isSidebarOpen} onClose={handleCloseSidebar} />
    </LayoutContainer>
  );
}

const DesktopSidebar = styled.div`
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

const LayoutContainer = styled.div`
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  min-height: 100dvh;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const PageContent = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

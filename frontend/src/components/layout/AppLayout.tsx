import type { ReactNode } from "react";
import styled from "styled-components";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <LayoutContainer>
      <Sidebar />
      <MainContainer>
        <Header />
        <PageContent>{children}</PageContent>
      </MainContainer>
    </LayoutContainer>
  );
}

const LayoutContainer = styled.div`
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  min-height: 100dvh;
`;

const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const PageContent = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.lg};
`;

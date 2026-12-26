import { useEffect, useRef } from "react";
import styled from "styled-components";

import Sidebar from "./Sidebar";
import Button from "../ui/Button";

import { FiX } from "react-icons/fi";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNavigation({
  isOpen,
  onClose,
}: MobileNavigationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <Drawer
      ref={dialogRef}
      id='mobile-navigation'
      aria-label='Mobile navigation'
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <DrawerContent>
        <CloseButtonContainer>
          <Button
            $variant='ghost'
            type='button'
            aria-label='Close navigation'
            onClick={onClose}
          >
            <FiX aria-hidden='true' />
          </Button>
        </CloseButtonContainer>
        <Sidebar onNavigate={onClose} />
      </DrawerContent>
    </Drawer>
  );
}

const Drawer = styled.dialog`
  position: fixed;
  inset: 0 auto 0 0;

  margin: 0;
  padding: 0;
  width: min(280px, 85vw);
  max-width: none;

  height: 100dvh;
  max-height: none;

  background-color: ${({ theme }) => theme.colors.sidebar};
  color: ${({ theme }) => theme.colors.text};

  border: none;

  overflow-y: auto;

  &::backdrop {
    background-color: rgba(0, 0, 0, 0.6);
  }
`;

const DrawerContent = styled.div`
  position: relative;
  min-height: 100%;
`;

// Can cause overlap with the X and Logo on very narrow screens.
const CloseButtonContainer = styled.div`
  position: absolute;
  top: ${({ theme }) => theme.spacing.sm};
  right: ${({ theme }) => theme.spacing.sm};
  z-index: 1;
`;

/*
  Replace with this should it become a problem
const CloseButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: ${({ theme }) => theme.spacing.sm};
`;
*/

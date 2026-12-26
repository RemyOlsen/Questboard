import { useEffect, useRef, type ReactNode } from "react";
import styled from "styled-components";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  preventClose?: boolean;
  title: string;
  children: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  preventClose = false,
  title,
  children,
}: ModalProps) {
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
    <DialogContainer
      ref={dialogRef}
      aria-label={title}
      closedby={preventClose ? "none" : "closerequest"}
      onCancel={(event) => {
        event.preventDefault();

        if (!preventClose) {
          onClose();
        }
      }}
    >
      <ModalTitle>{title}</ModalTitle>

      {children}
    </DialogContainer>
  );
}

const DialogContainer = styled.dialog`
  width: min(32rem, calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  box-sizing: border-box;
  overflow-wrap: anywhere;
  overflow-y: auto;
  text-align: left;

  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.spacing.lg};

  margin: auto;

  &::backdrop {
    background: rgba(0, 0, 0, 0.65);
  }
`;

const ModalTitle = styled.h2`
  margin: 0 0 ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

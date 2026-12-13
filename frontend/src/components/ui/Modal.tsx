import { useEffect, useRef, type ReactNode } from "react";
import styled from "styled-components";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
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
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h2>{title}</h2>

      {children}

      <button type='button' onClick={onClose}>
        Close
      </button>
    </DialogContainer>
  );
}

const DialogContainer = styled.dialog`
  text-align: left;
  background: #30253a;
  color: white;
  border: 2px solid #51445e;
  border-radius: 12px;
  padding: 24px;
  width: min(32rem, calc(100% -2rem));
  box-sizing: border-box;
  margin: auto;

  &::backdrop {
    background: rgba(0, 0, 0, 0.65);
  }
`;

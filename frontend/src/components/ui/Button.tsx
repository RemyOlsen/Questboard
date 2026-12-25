import styled, { css } from "styled-components";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
interface ButtonProps {
  $variant?: ButtonVariant;
}

const variants = {
  primary: css`
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primaryHover};
    }
  `,

  secondary: css`
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.border};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.surfaceElevated};
    }
  `,

  danger: css`
    background-color: ${({ theme }) => theme.colors.danger};
    color: ${({ theme }) => theme.colors.onPrimary};

    &:hover:not(:disabled) {
      filter: brightness(1.1);
    }
  `,

  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.textMuted};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.surfaceElevated};
      color: ${({ theme }) => theme.colors.text};
    }
  `,
};

const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md}; // Height - Width

  // background-color: ${({ theme }) => theme.colors.primary};
  // color: ${({ theme }) => theme.colors.onPrimary};

  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

  cursor: pointer;
  transition: background-color 150ms ease;

  // Prevents disabled buttons from receiving hover styling
  // &:hover:not(:disabled) {
  //   background-color: ${({ theme }) => theme.colors.primaryHover};
  // }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  // Provides a visible focus indicated for keyboard navigation
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }

  ${({ $variant = "primary" }) => variants[$variant]}
`;

export default Button;

import { ComponentChildren } from 'preact';

import { css } from 'goober';
import { theme } from '@providers/theme.ts';

type ButtonProps = {
  children: ComponentChildren;
  on_click?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  style?: string;
};

export const Button = ({
  children,
  on_click,
  disabled = false,
  type = 'button',
  style,
}: ButtonProps) => {
  const merged_class = [classes.button, style].filter(Boolean).join(' ');

  return (
    <button
      class={merged_class}
      type={type}
      disabled={disabled}
      onClick={on_click}
    >
      {children}
    </button>
  );
};

const classes = {
  button: css`
    padding: 12px;
    background: none;
    font-family: inherit;
    border: 1px solid ${theme.colors.border_tertiary};
    color: ${theme.colors.text_primary};
    transition: 150ms;

    &:hover {
      background: ${theme.colors.background_panel};
      border: 1px solid ${theme.colors.border_primary};
      cursor: pointer;
    }

    &:disabled {
      background: ${theme.colors.background_panel};
      border: 1px solid ${theme.colors.border_secondary};
      color: ${theme.colors.text_muted};
      cursor: not-allowed;
      opacity: 0.7;
    }

    &:disabled:hover {
      background: ${theme.colors.background_panel};
      border: 1px solid ${theme.colors.border_secondary};
    }
  `,
};

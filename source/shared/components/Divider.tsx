import { css } from 'goober';
import { theme } from '@providers/theme.ts';

type DividerProps = {
  width?: number | null;
};

export const Divider = ({ width = null }: DividerProps) => {
  return (
    <div
      class={classes.divider}
      style={{ width: width ? `${width}px` : '100%' }}
    />
  );
};

const classes = {
  divider: css`
    height: 1px;
    background: ${theme.colors.border_tertiary};
    flex-shrink: 0;
  `,
};

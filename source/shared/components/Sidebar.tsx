import { css } from 'goober';
import { theme } from '@providers/theme.ts';
import { ComponentChild, ComponentChildren } from 'preact';

type SidebarProps = {
  header: ComponentChild;
  children: ComponentChildren;
};

export const Sidebar = ({ header, children }: SidebarProps) => {
  return (
    <div class={classes.sidebar_container}>
      <div class={classes.sidebar_header}>
        {header}
      </div>
      <div class={classes.sidebar_content}>
        {children}
      </div>
    </div>
  );
};

const classes = {
  sidebar_container: css`
    background-color: ${theme.colors.background_panel};
    border-right: 1px solid ${theme.colors.border_primary};
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
  `,
  sidebar_header: css`
    height: 36px;
    padding: 0 12px;
    font-size: 13px;
    color: ${theme.colors.text_primary};
    border-bottom: 1px solid ${theme.colors.border_primary};
    display: flex;
    align-items: center;
    flex-shrink: 0;
  `,
  sidebar_content: css`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
  `,
};

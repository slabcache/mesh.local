import { css } from 'goober';

import { theme } from '@providers/theme.ts';
import { Page as ChatPage } from '@pages/chat/Page.tsx';
import { Page as LoginPage } from '@pages/login/Page.tsx';
import { Page as RegisterPage } from '@pages/register/Page.tsx';

const { colors } = theme;

const classes = {
  app: css`
    width: 100%;
    height: 100%;
    background: ${colors.background_app};
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
  `,

  app_content: css`
    flex: 1;
    min-height: 0;
  `,
};

export const App = () => {
  return (
    <div class={classes.app}>
      <div class={classes.app_content}>
        <RegisterPage />
      </div>
    </div>
  );
};

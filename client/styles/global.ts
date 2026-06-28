import { glob } from 'goober/global';

import { theme } from '@providers/theme.ts';

const { colors } = theme;

glob`
  * {
    box-sizing: border-box;
  }

  html,
  body,
  #app {
    width: 100%;
    height: 100%;
    margin: 0;
  }

  body {
    background: ${colors.background_app};
    color: ${colors.text_primary};
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
    overflow: hidden;
  }

  .ci {
    width: 1em;
    height: 1em;
    display: inline-block;
    vertical-align: middle;
    stroke: currentColor;
    fill: none;
  }
`;

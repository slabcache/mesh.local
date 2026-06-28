import { css } from 'goober';

import { theme } from '@providers/theme.ts';
import { Text } from '@shared/components/Text.tsx';

export const Page = () => {
  return (
    <div class={classes.page_content}>
      <div class={classes.login_window}>
        <div class={classes.login_window_header}>
          <Text size={300} style={classes.header_text}>mesh.local</Text>
          <Text size={200} style={classes.header_subtext}>
            // terminal messaging platform
          </Text>
        </div>

        <div class={classes.input_container}>
          <Text size={300} style={classes.input_text}>HANDLE</Text>
          <div class={classes.input_row}>
            <Text size={300} style={classes.input_text}>@</Text>
            <input class={classes.input_field}></input>
          </div>
        </div>

        <div class={classes.input_container}>
          <Text size={300} style={classes.input_text}>PASSWORD</Text>
          <div class={classes.input_row}>
            <Text size={300} style={classes.input_text}>{'>'}</Text>
            <input class={classes.input_field} type='password'></input>
          </div>
        </div>

        <button class={classes.login_button} type='submit'>CONNECT</button>
        <div class={classes.secondary_action_row}>
          <Text size={200} style={classes.secondary_action_item}>register</Text>
          <Text size={200} style={classes.secondary_action_item}>
            forgot password
          </Text>
        </div>
      </div>
    </div>
  );
};

const classes = {
  page_content: css`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
    background: ${theme.colors.background_app};
    color: ${theme.colors.text_primary};
    align-items: center;
    justify-content: center;
  `,
  login_window: css`
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-width: 312px;
  `,
  login_window_header: css`
    display: flex;
    flex-direction: column;
  `,
  header_text: css`
  `,
  header_subtext: css`
    color: ${theme.colors.text_tertiary};
  `,
  input_container: css`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 12px 0px;
    border-bottom: 1px solid ${theme.colors.border_tertiary};

    &:focus-within span {
      color: ${theme.colors.text_primary};
    }
  `,
  input_row: css`
    display: flex;
    flex-direction: row;
    gap: 8px;
  `,
  input_text: css`
    color: ${theme.colors.text_tertiary};
    margin-top: 4px;
    transition: 150ms;
  `,
  input_field: css`
    width: 100%;
    background: none;
    border: 1px solid ${theme.colors.border_tertiary};
    padding: 4px 12px;
    outline: none;
    cursor: block;
    font: inherit;
    caret-shape: block;
    caret-color: ${theme.colors.text_primary};
    color: ${theme.colors.text_primary};
  `,
  login_button: css`
    padding: 12px;
    background: none;
    font-family: inherit;
    border: 1px solid ${theme.colors.border_tertiary};
    color: ${theme.colors.text_primary};
    transition: 150ms;

    &:hover {
      background: ${theme.colors.background_panel};
      border: 1px solid ${theme.colors.border_primary};
    }
  `,
  secondary_action_row: css`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  `,
  secondary_action_item: css`
    color: ${theme.colors.text_muted};
    transition: 150ms;

    &:hover {
      color: ${theme.colors.text_secondary};
    }
  `,
};

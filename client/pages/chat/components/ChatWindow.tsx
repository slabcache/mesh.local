import { css } from 'goober';

import { theme } from '@providers/theme.ts';
import { Text } from '@shared/components/Text.tsx';
import type { Message } from './types.ts';

type ChatWindowProps = {
  messages: Message[];
};

export const ChatWindow = ({ messages }: ChatWindowProps) => {
  return (
    <section class={classes.main_container}>
      <div class={classes.header_bar}>
        <Text style={classes.header_channel_name}>#general</Text>
        <Text style={classes.header_separator}>|</Text>
        <Text style={classes.header_description}>main channel</Text>
      </div>

      <div class={classes.message_list}>
        <div class={classes.day_divider}>today</div>
        {messages.map((message, index) => {
          const previous_message = index > 0 ? messages[index - 1] : null;
          const should_show_time = previous_message?.time !== message.time;

          return (
            <div
              class={classes.message_container}
              key={`${message.author}-${index}`}
            >
              <div class={classes.message_time_column}>
                {should_show_time
                  ? <Text style={classes.message_time}>{message.time}</Text>
                  : null}
              </div>
              <div class={classes.message_divider_column}>
                <span class={classes.message_divider}></span>
              </div>
              <div class={classes.message_body}>
                <Text
                  style={`${classes.message_author} ${
                    message.authorType === 'user'
                      ? classes.message_author_user
                      : message.authorType === 'bot'
                      ? classes.message_author_bot
                      : classes.message_author_system
                  }`.trim()}
                >
                  {message.author}
                </Text>
                <div
                  class={`${classes.message_content} ${
                    message.system ? classes.message_content_system : ''
                  }`.trim()}
                >
                  {message.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div class={classes.input_container}>
        <div class={classes.input_row}>
          <Text style={classes.input_prompt}>[#general] &gt;</Text>
          <input class={classes.input_field}></input>
        </div>
      </div>
    </section>
  );
};

const classes = {
  main_container: css`
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    background: ${theme.colors.background_app};
  `,
  header_bar: css`
    display: flex;
    align-items: center;
    height: 36px;
    padding: 0 12px;
    border-bottom: 1px solid ${theme.colors.border_tertiary};
    background: ${theme.colors.background_panel};
    flex-shrink: 0;
  `,
  header_channel_name: css`
    color: ${theme.colors.text_primary};
    font-size: 13px;
  `,
  header_separator: css`
    color: ${theme.colors.border_emphasis};
    margin: 0 8px;
  `,
  header_description: css`
    color: ${theme.colors.text_low_contrast};
    font-size: 12px;
  `,
  message_list: css`
    flex: 1;
    overflow-y: auto;
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: ${theme.colors.border_primary};
      border-radius: 4px;
    }
  `,
  day_divider: css`
    font-size: 11px;
    color: ${theme.colors.text_faint};
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 4px 0;

    &::before,
    &::after {
      content: "";
      flex: 1;
      height: 1px;
      background: ${theme.colors.border_tertiary};
    }
  `,
  message_container: css`
    display: grid;
    grid-template-columns: 44px 12px minmax(0, 1fr);
    align-items: start;
    column-gap: 0;
    padding: 4px 8px;
    border-radius: 4px;

    &:hover {
      background: ${theme.colors.background_hover};
    }
  `,
  message_time_column: css`
    display: flex;
    justify-content: flex-end;
    padding-top: 1px;
  `,
  message_divider_column: css`
    display: flex;
    justify-content: center;
    align-self: stretch;
  `,
  message_time: css`
    font-size: 11px;
    color: ${theme.colors.text_system};
    white-space: nowrap;
  `,
  message_divider: css`
    width: 1px;
    height: 100%;
    background: ${theme.colors.border_tertiary};
    opacity: 0.9;
  `,
  message_body: css`
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  `,
  message_author: css`
    font-size: 12px;
  `,
  message_author_user: css`
    color: ${theme.colors.text_user};
  `,
  message_author_bot: css`
    color: ${theme.colors.text_primary};
  `,
  message_author_system: css`
    color: ${theme.colors.text_system};
  `,
  message_content: css`
    font-size: 13px;
    color: ${theme.colors.text_primary};
    line-height: 1.5;
    word-break: break-word;
  `,
  message_content_system: css`
    font-size: 12px;
    color: ${theme.colors.text_system};
  `,
  input_container: css`
    height: 36px;
    padding: 0 12px;
    border-top: 1px solid ${theme.colors.border_tertiary};
    background: ${theme.colors.background_panel};
    flex-shrink: 0;
    display: flex;
    align-items: center;
  `,
  input_row: css`
    width: 100%;
    display: flex;
    align-items: center;
    gap: 8px;
  `,
  input_prompt: css`
    color: ${theme.colors.text_primary};
    font-size: 13px;
    user-select: none;
    flex-shrink: 0;
  `,
  input_field: css`
    width: 100%;
    background: none;
    border: none;
    outline: none;
    cursor: block;
    font: inherit;
    font-size: 13px;
    caret-shape: block;
    caret-color: ${theme.colors.text_primary};
    color: ${theme.colors.text_primary};
  `,
};

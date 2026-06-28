import { css } from 'goober';

import { bots, channels, messages } from './components/mockData.tsx';
import { ChatSidebar } from '@pages/chat/components/ChatSidebar.tsx';
import { ChatWindow } from '@pages/chat/components/ChatWindow.tsx';
import { theme } from '@providers/theme.ts';
import { Text } from '@shared/components/Text.tsx';

export const Page = () => {
  const active_channel = channels.find((channel) => channel.active)?.name ??
    'general';
  const online_bot_count = bots.filter((bot) => bot.status === 'online').length;
  const idle_bot_count = bots.filter((bot) => bot.status === 'idle').length;
  const offline_bot_count =
    bots.filter((bot) => bot.status === 'offline').length;
  const system_message_count =
    messages.filter((message) => message.system).length;
  const latest_message_time = messages[messages.length - 1]?.time ?? '--:--';

  return (
    <main class={classes.page_root}>
      <div class={classes.page_body}>
        <ChatSidebar channels={channels} bots={bots} />
        <ChatWindow messages={messages} />
      </div>
      <footer class={classes.page_footer}>
        <div class={classes.footer_item}>
          <Text style={classes.footer_label}>channel</Text>
          <Text style={classes.footer_value}>#{active_channel}</Text>
        </div>
        <div class={classes.footer_item}>
          <Text style={classes.footer_label}>messages</Text>
          <Text style={classes.footer_value}>{messages.length}</Text>
        </div>
        <div class={classes.footer_item}>
          <Text style={classes.footer_label}>system</Text>
          <Text style={classes.footer_value}>{system_message_count}</Text>
        </div>
        <div class={classes.footer_item}>
          <Text style={classes.footer_label}>bots</Text>
          <Text style={classes.footer_value}>
            {online_bot_count} online / {idle_bot_count} idle /{' '}
            {offline_bot_count} offline
          </Text>
        </div>
        <div class={classes.footer_item}>
          <Text style={classes.footer_label}>last event</Text>
          <Text style={classes.footer_value}>{latest_message_time}</Text>
        </div>
      </footer>
    </main>
  );
};

const classes = {
  page_root: css`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
    background: ${theme.colors.background_app};
    color: ${theme.colors.text_primary};
  `,
  page_body: css`
    width: 100%;
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 192px 1fr;

    @media (max-width: 800px) {
      grid-template-columns: 1fr;
    }
  `,
  page_footer: css`
    width: 100%;
    min-height: 28px;
    padding: 0 12px;
    border-top: 1px solid ${theme.colors.border_tertiary};
    background: ${theme.colors.background_panel};
    display: flex;
    align-items: center;
    gap: 16px;
    overflow-x: auto;
    white-space: nowrap;

    &::-webkit-scrollbar {
      height: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: ${theme.colors.border_primary};
    }
  `,
  footer_item: css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  `,
  footer_label: css`
    font-size: 10px;
    letter-spacing: 0.08em;
    color: ${theme.colors.text_muted};
    text-transform: uppercase;
  `,
  footer_value: css`
    font-size: 11px;
    color: ${theme.colors.text_primary};
  `,
};

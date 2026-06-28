import { css } from 'goober';

import { Sidebar } from '@shared/components/Sidebar.tsx';
import { Text } from '@shared/components/Text.tsx';
import { theme } from '@providers/theme.ts';
import type { Bot, Channel } from './types.ts';

type ChatSidebarProps = {
  channels: Channel[];
  bots: Bot[];
};

export const ChatSidebar = ({ channels, bots }: ChatSidebarProps) => {
  return (
    <Sidebar header={<Text style={classes.server_name}>mesh.local</Text>}>
      <div class={classes.channels_section}>
        <div class={classes.section_label}>channels</div>
        <div class={classes.channel_list}>
          {channels.map((channel) => (
            <div
              class={`${classes.channel_item} ${
                channel.active ? classes.channel_item_active : ''
              }`.trim()}
              key={channel.name}
            >
              <Text
                style={`${classes.channel_prefix} ${classes.inherit_color}`
                  .trim()}
              >
                #
              </Text>
              <Text style={classes.inherit_color}>{channel.name}</Text>
              {channel.unread
                ? <Text style={classes.channel_badge}>{channel.unread}</Text>
                : null}
            </div>
          ))}
        </div>
      </div>

      <div class={classes.bots_section}>
        <div class={classes.section_label}>bots</div>
        <div class={classes.bot_list}>
          {bots.map((bot) => (
            <div class={classes.bot_item} key={bot.name}>
              <div
                class={`${classes.bot_status_dot} ${
                  bot.status === 'online'
                    ? classes.bot_status_dot_online
                    : bot.status === 'idle'
                    ? classes.bot_status_dot_idle
                    : classes.bot_status_dot_offline
                }`.trim()}
              >
              </div>
              <Text
                style={`${classes.bot_name} ${
                  bot.active ? classes.bot_name_active : ''
                }`.trim()}
              >
                {bot.name}
              </Text>
              <Text style={classes.bot_role}>{bot.role}</Text>
            </div>
          ))}
        </div>
      </div>

      <div class={classes.footer_section}>
        <div class={classes.footer_label}>connected as</div>
        <div class={classes.footer_handle}>@yourname</div>
      </div>
    </Sidebar>
  );
};

const classes = {
  sidebar_container: css`
    min-width: 0;

    @media (max-width: 800px) {
      display: none;
    }
  `,
  server_name: css`
    font-size: 13px;
    color: ${theme.colors.text_primary};
    letter-spacing: 0;
    text-transform: none;
  `,
  channels_section: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    padding: 8px 0 8px;
    border-bottom: 1px solid ${theme.colors.border_secondary};
  `,
  channel_list: css`
    flex: 1;
    min-height: 0;
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: ${theme.colors.border_primary};
      border-radius: 2px;
    }
  `,
  section_label: css`
    padding: 0 12px 4px;
    font-size: 10px;
    letter-spacing: 0.1em;
    color: ${theme.colors.text_muted};
  `,
  channel_item: css`
    padding: 4px 12px;
    font-size: 12px;
    color: ${theme.colors.text_tertiary};
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0;

    &:hover {
      color: ${theme.colors.text_secondary};
    }
  `,
  channel_item_active: css`
    color: ${theme.colors.text_primary};
  `,
  channel_prefix: css`
    margin-right: 4px;
  `,
  channel_badge: css`
    margin-left: auto;
    background: ${theme.colors.border_emphasis};
    color: ${theme.colors.text_primary};
    font-size: 10px;
    padding: 0 4px;
    border-radius: 4px;
  `,
  inherit_color: css`
    color: inherit;
  `,
  bots_section: css`
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    padding: 8px 0 8px;
  `,
  bot_list: css`
    flex: 1;
    min-height: 0;
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: ${theme.colors.border_primary};
      border-radius: 2px;
    }
  `,
  bot_item: css`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px;
  `,
  bot_status_dot: css`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  `,
  bot_status_dot_online: css`
    background: ${theme.colors.status_online};
    box-shadow: 0 0 4px ${theme.colors.status_online_glow_strong};
  `,
  bot_status_dot_idle: css`
    background: ${theme.colors.status_idle};
    box-shadow: 0 0 4px ${theme.colors.status_idle_glow_strong};
  `,
  bot_status_dot_offline: css`
    background: ${theme.colors.status_offline};
  `,
  bot_name: css`
    color: ${theme.colors.text_tertiary};
    font-size: 12px;
  `,
  bot_name_active: css`
    color: ${theme.colors.text_secondary};
  `,
  bot_role: css`
    color: ${theme.colors.text_faint};
    font-size: 11px;
  `,
  footer_section: css`
    height: 36px;
    padding: 0 12px;
    border-top: 1px solid ${theme.colors.border_tertiary};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  `,
  footer_label: css`
    color: ${theme.colors.text_low_contrast};
    font-size: 12px;
    white-space: nowrap;
  `,
  footer_handle: css`
    color: ${theme.colors.text_primary};
    font-size: 11px;
    white-space: nowrap;
  `,
};

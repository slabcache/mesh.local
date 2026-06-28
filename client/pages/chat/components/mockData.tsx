import { css } from 'goober';

import { theme } from '@providers/theme.ts';
import { Text } from '@shared/components/Text.tsx';
import type { Bot, Channel, Message } from './types.ts';

const text_styles = {
  command_text: css`
    color: ${theme.colors.text_command};
  `,
  value_text: css`
    color: ${theme.colors.text_value};
  `,
  warning_text: css`
    color: ${theme.colors.text_warning};
  `,
  code_text: css`
    color: ${theme.colors.text_warning};
    background: ${theme.colors.border_secondary};
    padding: 0 4px;
    border-radius: 2px;
    font-family: "Share Tech Mono", "Courier New", monospace;
  `,
};

const initial_channels: Channel[] = [
  { name: 'general', unread: 3, active: true },
  { name: 'dev' },
  { name: 'alerts' },
  { name: 'logs' },
];

const generated_channel_count = 50 - initial_channels.length;

const generated_channels: Channel[] = Array.from(
  { length: generated_channel_count },
  (_, index) => ({
    name: `channel-${index + 1}`,
  }),
);

export const channels: Channel[] = [
  ...initial_channels,
  ...generated_channels,
];

export const messages: Message[] = [
  {
    author: '*',
    authorType: 'system',
    time: '09:01',
    text: 'echo joined #general',
    system: true,
  },
  {
    author: '*',
    authorType: 'system',
    time: '09:02',
    text: 'weatherd joined #general',
    system: true,
  },
  {
    author: 'you',
    authorType: 'user',
    time: '09:14',
    text: (
      <>
        <Text style={text_styles.command_text}>!weather</Text> auckland
      </>
    ),
  },
  {
    author: 'weatherd',
    authorType: 'bot',
    time: '09:14',
    text: (
      <>
        auckland · <Text style={text_styles.value_text}>14°C</Text>{' '}
        overcast · wind <Text style={text_styles.value_text}>18km/h</Text> SW ·
        {' '}
        <Text style={text_styles.warning_text}>rain likely after 15:00</Text>
      </>
    ),
  },
  {
    author: 'you',
    authorType: 'user',
    time: '09:31',
    text: (
      <>
        <Text style={text_styles.command_text}>!ask</Text>{' '}
        good approach for a TCP state machine in rust
      </>
    ),
  },
  {
    author: 'llm',
    authorType: 'bot',
    time: '09:31',
    text: (
      <>
        enum per state - <code class={text_styles.code_text}>SynSent</code>{' '}
        <code class={text_styles.code_text}>Established</code>{' '}
        <code class={text_styles.code_text}>TimeWait</code>. match on{' '}
        <code class={text_styles.code_text}>(state, segment)</code>{' '}
        tuples. watch out for simultaneous open, most impls skip it quietly.
        ring buffer per-conn for out-of-order before you touch windowing.
      </>
    ),
  },
  {
    author: 'cronbot',
    authorType: 'bot',
    time: '09:44',
    text: (
      <>
        -&gt; daily reminder: stand-up in{' '}
        <Text style={text_styles.warning_text}>15 min</Text>
      </>
    ),
  },
  {
    author: 'you',
    authorType: 'user',
    time: '10:02',
    text: (
      <>
        <Text style={text_styles.command_text}>!echo</Text> this is a test
      </>
    ),
  },
  {
    author: 'echo',
    authorType: 'bot',
    time: '10:02',
    text: 'this is a test',
  },
  {
    author: 'you',
    authorType: 'user',
    time: '10:02',
    text: 'looks good',
  },
  {
    author: '*',
    authorType: 'system',
    time: '10:09',
    text: 'statsd disconnected (timeout)',
    system: true,
  },
];

const initial_bots: Bot[] = [
  { name: 'echo', role: 'repeater', status: 'online', active: true },
  { name: 'weatherd', role: 'api', status: 'online', active: true },
  { name: 'cronbot', role: 'sched', status: 'idle', active: true },
  { name: 'llm', role: 'claude', status: 'online', active: true },
  { name: 'statsd', role: 'metrics', status: 'offline' },
];

const generated_bot_count = 50 - initial_bots.length;

const generated_bots: Bot[] = Array.from(
  { length: generated_bot_count },
  (_, index) => ({
    name: `bot-${index + 1}`,
    role: 'worker',
    status: index % 3 === 0 ? 'online' : index % 3 === 1 ? 'idle' : 'offline',
    active: index % 3 !== 2,
  }),
);

export const bots: Bot[] = [
  ...initial_bots,
  ...generated_bots,
];

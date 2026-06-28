import type { JSX } from 'preact';

export type Channel = {
  name: string;
  unread?: number;
  active?: boolean;
};

export type Message = {
  author: string;
  authorType: 'system' | 'user' | 'bot';
  time: string;
  text: string | JSX.Element;
  system?: boolean;
};

export type Bot = {
  name: string;
  role: string;
  status: 'online' | 'idle' | 'offline';
  active?: boolean;
};

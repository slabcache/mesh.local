import { h, render } from 'preact';
import { setup } from 'goober';

import './styles/global.ts';
import { App } from './app.tsx';

setup(h);

render(<App />, document.getElementById('app')!);

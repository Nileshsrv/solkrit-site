/** Build-time prerender entry. See scripts/prerender.mjs. */
import { renderToString } from 'react-dom/server';
import { App } from './App';

export function render(): string {
  return renderToString(<App />);
}

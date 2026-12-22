import { createElement } from 'react';
import { getEmojiUrl } from './index.js';
export function ClayEmoji({ name, size = 24, format, baseUrl, alt = '', style, ...rest }) {
  return createElement('img', { src: getEmojiUrl(name, { format, baseUrl }), width: size, height: size, alt, draggable: false, loading: 'lazy', decoding: 'async', style: { display: 'inline-block', verticalAlign: '-0.15em', ...style }, ...rest });
}

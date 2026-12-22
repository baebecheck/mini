import type { ImgHTMLAttributes } from 'react';
import type { ClayEmojiId } from './index.js';
export interface ClayEmojiProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> {
  name: ClayEmojiId;
  size?: number;
  format?: 'webp' | 'png';
  baseUrl?: string;
}
export declare function ClayEmoji(props: ClayEmojiProps): JSX.Element;

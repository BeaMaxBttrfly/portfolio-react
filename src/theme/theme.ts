import type { ColorScheme } from '@mantine/core';

export type ColourScheme = Extract<ColorScheme, 'light' | 'dark'>;

export const getInitialColourScheme = (
  cookieHeader: string | null,
): ColourScheme => {
  const savedColourScheme = cookieHeader
    ?.split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('colour-scheme='))
    ?.slice('colour-scheme='.length);

  return savedColourScheme === 'dark' ? 'dark' : 'light';
};

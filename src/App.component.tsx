import { useEffect, useState } from 'react';
import {
  ColorScheme,
  ColorSchemeProvider,
  MantineProvider,
} from '@mantine/core';
import Layout from './structure/Layout/Layout.component';
import { useHotkeys } from '@mantine/hooks';
import { QueryClient, QueryClientProvider } from 'react-query';
import { HelmetProvider, HelmetServerState } from 'react-helmet-async';
import { ColourScheme } from './theme/theme';

type AppProps = {
  queryClient: QueryClient;
  initialColourScheme?: ColourScheme;
  helmetContext?: { helmet?: HelmetServerState };
};

function App({
  queryClient,
  initialColourScheme = 'light',
  helmetContext,
}: AppProps) {
  const [colourScheme, setColourScheme] =
    useState<ColorScheme>(initialColourScheme);

  useEffect(() => {
    const savedColourScheme =
      window.localStorage?.getItem('colour-scheme') ?? null;

    if (savedColourScheme === 'light' || savedColourScheme === 'dark') {
      setColourScheme(savedColourScheme);
    } else {
      const prefersDark =
        window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
      setColourScheme(prefersDark ? 'dark' : 'light');
    }
  }, []);

  const toggleColourScheme = (value?: ColorScheme) => {
    const nextColourScheme =
      value || (colourScheme === 'dark' ? 'light' : 'dark');

    setColourScheme(nextColourScheme);
    window.localStorage?.setItem('colour-scheme', nextColourScheme);
    document.cookie = `colour-scheme=${nextColourScheme}; Path=/; SameSite=Lax`;
  };

  useHotkeys([['ctrl+B', () => toggleColourScheme()]]);

  return (
    <QueryClientProvider client={queryClient}>
      <ColorSchemeProvider
        colorScheme={colourScheme}
        toggleColorScheme={toggleColourScheme}
      >
        <MantineProvider
          theme={{
            colorScheme: colourScheme,
            fontFamily: 'Alata, sans-serif',
            headings: { fontFamily: 'Alata, sans-serif' },
          }}
          withGlobalStyles
          withNormalizeCSS
        >
          <HelmetProvider context={helmetContext}>
            <div data-theme={colourScheme}>
              <Layout />
            </div>
          </HelmetProvider>
        </MantineProvider>
      </ColorSchemeProvider>
    </QueryClientProvider>
  );
}

export default App;

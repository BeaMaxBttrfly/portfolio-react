import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import { DehydratedState, hydrate } from 'react-query';
import App from './App.component';
import { createQueryClient } from './queryClient';
import reportWebVitals from './reportWebVitals';
import { ColourScheme, getInitialColourScheme } from './theme/theme';
import './index.scss';

type PortfolioHydrationState = {
  queryState: DehydratedState;
  colourScheme: ColourScheme;
};

declare global {
  interface Window {
    __PORTFOLIO_STATE__?: PortfolioHydrationState;
  }
}

export const hydrateApp = (
  container: Element,
  hydrationState?: DehydratedState | PortfolioHydrationState,
) => {
  const queryClient = createQueryClient();
  const state = hydrationState ?? window.__PORTFOLIO_STATE__;
  const queryState =
    state && 'queryState' in state ? state.queryState : state;
  const colourScheme =
    state && 'colourScheme' in state
      ? state.colourScheme
      : getInitialColourScheme(document.cookie);

  if (queryState) {
    hydrate(queryClient, queryState);
  }

  ReactDOM.hydrate(
    <React.StrictMode>
      <BrowserRouter>
        <App
          queryClient={queryClient}
          initialColourScheme={colourScheme}
        />
      </BrowserRouter>
    </React.StrictMode>,
    container,
  );

  return queryClient;
};

const root = document.getElementById('root');

if (root) {
  hydrateApp(root);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

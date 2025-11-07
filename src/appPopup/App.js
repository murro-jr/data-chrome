import './App.css';

import React, {useEffect} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Header} from './components/header/header.jsx';
import {
  VIEW_EXTENSIONS,
  VIEW_LOGIN,
  VIEW_MANAGE_EXCLUSIONS,
  VIEW_ONBOARDING,
  VIEW_START_PROSPECT,
} from './constants/views.js';
import {Context} from './ContextWrapper.js';
import {Extensions} from './pages/extensions/extensions.jsx';
import {Login} from './pages/login/login.jsx';
import {ManageExclusions} from './pages/manageExclusions/manageExclusions.jsx';
import {StartProspect} from './pages/startProspect/startProspect.jsx';
import {Onboarding} from './pages/onboarding/onboarding.jsx';

function renderContent(view) {
  switch (view) {
    case VIEW_START_PROSPECT:
      return <StartProspect />;

    case VIEW_LOGIN:
      return <Login />;

    case VIEW_EXTENSIONS:
      return <Extensions />;

    case VIEW_MANAGE_EXCLUSIONS:
      return <ManageExclusions />;

    case VIEW_ONBOARDING:
      return <Onboarding />;
  }
}

export function App() {
  const view = useContextSelector(Context, (c) => c.view);

  return (
    <div className="App">
      {view !== VIEW_START_PROSPECT && <Header />}
      {renderContent(view)}
    </div>
  );
}

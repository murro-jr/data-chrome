'use client';

import './App.css';

import React, {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {ExportPopup} from './components/exportPopup/exportPopup.jsx';
import {Footer} from './components/footer/footer.jsx';
import {Header} from './components/header/header.jsx';
import {ShortlistPopup} from './components/shortlistPopup/shortlistPopup.jsx';
import {Spinner} from './components/spinner/spinner.jsx';
import {UpgradePlanPopup} from './components/upgradePlanPopup/upgradePlanPopup.jsx';
import {
  VIEW_ACCOUNT,
  VIEW_EMAIL_COMPOSER,
  VIEW_INSIGHTS,
  VIEW_LOADING,
  VIEW_NOT_FOUND,
  VIEW_PEOPLE,
  VIEW_PROFILE,
} from './constants/views.js';
import {Context} from './ContextWrapper.js';
import {Account} from './pages/account/account.jsx';
import {Insights} from './pages/insights/insights.jsx';
import {NotFound} from './pages/not-found/not-found.jsx';
import {People} from './pages/people/people.jsx';
import {Profile} from './pages/profile/profile.jsx';
import {EmailComposer} from './pages/email-composer/email-composer.jsx';
import {updateChromeExtensionUse} from './lib/user.js';

function renderContent(view) {
  switch (view) {
    case VIEW_PROFILE:
      return (
        <>
          <Profile />
          <Footer />
        </>
      );

    case VIEW_PEOPLE:
      return (
        <>
          <People />
          <Footer />
        </>
      );

    case VIEW_INSIGHTS:
      return (
        <>
          <Insights />
          <Footer />
        </>
      );

    case VIEW_ACCOUNT:
      return (
        <>
          <Account />
          <Footer />
        </>
      );

    case VIEW_EMAIL_COMPOSER:
      return (
        <>
          <EmailComposer />
          <Footer />
        </>
      );

    case VIEW_NOT_FOUND:
      return <NotFound />;

    case VIEW_LOADING:
      return <Spinner />;
  }
}

export function App() {
  const view = useContextSelector(Context, (c) => c.view);
  const popupActive = useContextSelector(Context, (c) => c.popupActive);
  const [mouseHandled, setMouseHandled] = useState(false);

  const handleMouseMove = async () => {
    if (!mouseHandled) {
      const result = await updateChromeExtensionUse();
      if (result.success) {
        setMouseHandled(true);
      }
    }
  };

  return (
    <div className={`App ${popupActive && 'Popup-active'}`} onMouseMove={handleMouseMove}>
      <Header />
      {renderContent(view)}
      <ShortlistPopup />
      <ExportPopup />
      <UpgradePlanPopup />
      <div id="tooltip-container" />
    </div>
  );
}

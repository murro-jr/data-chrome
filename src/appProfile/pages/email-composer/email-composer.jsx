'use client';

import './email-composer.css';
import {EmailForm} from './_components/email-form';
import {useContextSelector} from 'use-context-selector';
import {Context} from '../../ContextWrapper';
import {VIEW_EMAIL_COMPOSER} from '../../constants/views';
import {EmailInfoMessage} from './_components/email-info-message';
import {useState} from 'react';

export function EmailComposer() {
  const previousView = useContextSelector(Context, (c) => c.previousView);
  const setPreviousView = useContextSelector(Context, (c) => c.setPreviousView);
  const setView = useContextSelector(Context, (c) => c.setView);
  const popupActive = useContextSelector(Context, (c) => c.popupActive);

  const [messageState, setMessageState] = useState(null);

  const handleBackBtn = () => {
    const prevView = previousView;
    setPreviousView(VIEW_EMAIL_COMPOSER);
    setView(prevView);
  };

  return (
    <div className={`email-container ${popupActive && 'popup-active'}`}>
      <div className={'email-header'}>
        <img alt={'back-btn'} src="/images/icons/arrow-left-long-line.svg" onClick={handleBackBtn} />
        <span>New email</span>
      </div>
      {!messageState ? (
        <EmailForm handleBackBtn={handleBackBtn} setMessageState={setMessageState} />
      ) : (
        <EmailInfoMessage messageState={messageState} />
      )}
    </div>
  );
}

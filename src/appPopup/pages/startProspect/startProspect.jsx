import './startProspect.css';

import {useEffect} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Button} from '../../../common/components/button/button.jsx';
import {CookieNames} from '../../../common/constants/cookieNames.js';
import {getCookie, setCookie} from '../../../common/util/cookie.js';
import {VIEW_LOGIN} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';

export function StartProspect() {
  const setView = useContextSelector(Context, (c) => c.setView);

  useEffect(() => {
    (async () => {
      const viewed = await getCookie(CookieNames.GREETING_VIEWED);
      if (viewed) {
        setView(VIEW_LOGIN);
      }
    })();
  }, []);

  const onClick = async () => {
    await setCookie(CookieNames.GREETING_VIEWED, 'true');
    setView(VIEW_LOGIN);
  };

  return (
    <div className="prospect-container">
      <img className="prospect-logo" src="/images/logo.svg" alt={'logo'} />
      <div className="prospect-body">
        <div className="prospect-body-paragraph">
          Supercharge your outbound go-to-market strategy with the largest B2B intelligence database in SEA & ANZ with
          over 2 million local businesses and 11 million people in the region.
        </div>
        <div className="prospect-body-paragraph">
          Use this Chrome Extension to easily discover accounts in niche industries that you wouldn’t have known and
          start developing new pipelines for your organization.
        </div>
      </div>
      <Button enabled className={'start-prospect'} onClick={onClick}>
        Start prospecting
      </Button>
    </div>
  );
}

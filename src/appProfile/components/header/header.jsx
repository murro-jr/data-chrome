import './header.css';

import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Button} from '../../../common/components/button/button.jsx';
import {CLIENT_URL} from '../../../common/constants/env.js';
import {INFINITY_CREDITS} from '../../constants/credits.js';
import {Context} from '../../ContextWrapper.js';

export function Header() {
  const isAuth = useContextSelector(Context, (c) => c.isAuth);
  const user = useContextSelector(Context, (c) => c.user);
  const view = useContextSelector(Context, (c) => c.view);

  const [credit, setCredit] = useState(isAuth && user ? user.credit : 0);
  const [creditMonthly, setCreditMonthly] = useState(isAuth && user ? user.creditMonthly : 0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    setCredit(isAuth && user ? user.credit : 0);
    setCreditMonthly(isAuth && user ? user.creditMonthly : 0);
  }, [isAuth, user]);

  const handleClose = () => window.close();
  return (
    <div className={'header-container'}>
      <div className={'header-container-wrapper'}>
        <a className={'header-logo'} href={CLIENT_URL} target={'_blank'} rel={'noreferrer'}>
          <img src="/images/logo.svg" alt={'logo'} />
        </a>

        {isAuth && (
          <div className={'header-credits'}>
            {credit === INFINITY_CREDITS || creditMonthly === INFINITY_CREDITS
              ? 'Unlimited credits'
              : `${credit}/${creditMonthly} credits left`}
          </div>
        )}

        <Button className={'header-close-btn'} onClick={handleClose}>
          <img src={isAuth ? '/images/icons/close-hyphen.svg' : '/images/icons/close-x.svg'} alt={'minimize-btn'} />
        </Button>
      </div>
    </div>
  );
}

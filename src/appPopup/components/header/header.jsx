import './header.css';

import {useEffect} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Button} from '../../../common/components/button/button.jsx';
import {CLIENT_URL} from '../../../common/constants/env.js';
import {Context} from '../../ContextWrapper.js';

export function Header() {
  const isAuth = useContextSelector(Context, (c) => c.isAuth);
  const view = useContextSelector(Context, (c) => c.view);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleClose = () => window.close();

  return (
    <div className={'header-container'}>
      <a className={'header-logo'} href={CLIENT_URL} target={'_blank'} rel={'noreferrer'}>
        <img src="/images/logo.svg" alt={'logo'} />
      </a>

      <Button className={'header-close-btn'} onClick={handleClose}>
        <img src={isAuth ? '/images/icons/close-hyphen.svg' : '/images/icons/close-x.svg'} alt={'minimize-btn'} />
      </Button>
    </div>
  );
}

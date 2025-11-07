import './upgradePlanPopup.css';

import {useContextSelector} from 'use-context-selector';

import {CLIENT_URL} from '../../../common/constants/env.js';
import {openLink} from '../../../common/util/helpers.js';
import {Context} from '../../ContextWrapper.js';
import {Popup} from '../popup/popup.jsx';

export function UpgradePlanPopup() {
  const upgradePlanPopup = useContextSelector(Context, (c) => c.upgradePlanPopup);
  const setUpgradePlanPopup = useContextSelector(Context, (c) => c.setUpgradePlanPopup);
  const setPopupActive = useContextSelector(Context, (c) => c.setPopupActive);

  if (!upgradePlanPopup) {
    return null;
  }

  const handleClose = () => {
    setUpgradePlanPopup(false);
    setPopupActive(false);
  };

  const handleConfirmClick = () => openLink({href: `${CLIENT_URL}/change-plan`});

  return (
    <Popup
      title={'Want more leads?'}
      titleClassName={'upgrade-plan-title'}
      handleClose={handleClose}
      leftBtnTitle={'Cancel'}
      leftBtnClassName={'upgrade-cancel'}
      handleLeftBtnClick={handleClose}
      rightBtnTitle={'View Plans'}
      rightBtnClassName={'upgrade-confirm'}
      handleRightBtnClick={handleConfirmClick}
      noLineSeparator
    />
  );
}

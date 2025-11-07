import './shortlistPopupNoAccess.css';

import PropTypes from 'prop-types';

import {CLIENT_URL} from '../../../../common/constants/env.js';
import {openLink} from '../../../../common/util/helpers.js';
import {Popup} from '../../popup/popup.jsx';

export function ShortlistPopupNoAccess({handleClose}) {
  const handleRightBtnClick = () => openLink({href: `${CLIENT_URL}/pricing`});

  return (
    <Popup
      title={'Want to shortlist your leads?'}
      titleClassName={'shortlist-popup-no-access-title'}
      handleClose={handleClose}
      leftBtnTitle={'Cancel'}
      leftBtnClassName={'shortlist-cancel'}
      handleLeftBtnClick={handleClose}
      rightBtnTitle={'Unlock now!'}
      rightBtnClassName={'shortlist-confirm'}
      handleRightBtnClick={handleRightBtnClick}
      noLineSeparator
    >
      <div className={'shortlist-unlock-plan'}>Unlock this feature with the right plan now!</div>
    </Popup>
  );
}

ShortlistPopupNoAccess.propTypes = {
  handleClose: PropTypes.func.isRequired,
};

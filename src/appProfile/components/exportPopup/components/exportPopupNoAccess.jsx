import './exportPopupNoAccess.css';

import PropTypes from 'prop-types';

import {CLIENT_URL} from '../../../../common/constants/env.js';
import {openLink} from '../../../../common/util/helpers.js';
import {Popup} from '../../popup/popup.jsx';

export function ExportPopupNoAccess({handleClose}) {
  const handleRightBtnClick = () => openLink({href: `${CLIENT_URL}/pricing`});

  return (
    <Popup
      title={'Want to export your leads?'}
      titleClassName={'export-popup-no-access-title'}
      handleClose={handleClose}
      leftBtnTitle={'Cancel'}
      leftBtnClassName={'export-cancel'}
      handleLeftBtnClick={handleClose}
      rightBtnTitle={'Unlock now!'}
      rightBtnClassName={'export-confirm'}
      handleRightBtnClick={handleRightBtnClick}
      noLineSeparator
    >
      <div className={'export-unlock-plan'}>Unlock this feature with the right plan now!</div>
    </Popup>
  );
}

ExportPopupNoAccess.propTypes = {
  handleClose: PropTypes.func.isRequired,
};

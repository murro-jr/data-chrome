import './shortlistPopupSucceedStep.css';

import PropTypes from 'prop-types';

import {CLIENT_URL} from '../../../../common/constants/env.js';
import {openLink} from '../../../../common/util/helpers.js';
import {Popup} from '../../popup/popup.jsx';

export function ShortlistPopupSucceedStep({addedText, listsNames, handleClose}) {
  const handleViewMyListsClick = () => openLink({href: `${CLIENT_URL}/filter`});

  return (
    <Popup
      title={'Add to Shortlist'}
      handleClose={handleClose}
      leftBtnTitle={'Done'}
      leftBtnClassName={'shortlist-done'}
      handleLeftBtnClick={handleClose}
      rightBtnTitle={'View my lists'}
      rightBtnClassName={'shortlist-view-my-lists'}
      handleRightBtnClick={handleViewMyListsClick}
    >
      <div className={'sl-popup-second-step-container'}>
        <img alt={'check-icon'} className={'sl-popup-second-step-icon'} src="/images/icons/checked.svg" />
        <div className={'sl-popup-second-step-content'}>
          {addedText} have been successfully added to {listsNames} lists!
        </div>
      </div>
    </Popup>
  );
}

ShortlistPopupSucceedStep.propTypes = {
  addedText: PropTypes.string.isRequired,
  listsNames: PropTypes.string.isRequired,

  handleClose: PropTypes.func.isRequired,
};

import './exportPopupSucceedStep.css';

import PropTypes from 'prop-types';

import {Popup} from '../../popup/popup.jsx';

export function ExportPopupSucceedStep({exportCount, handleClose}) {
  return (
    <Popup
      title={'Export Results'}
      titleClassName={'export-popup-success-title'}
      handleLeftBtnClick={handleClose}
      handleClose={handleClose}
      leftBtnTitle={'Close'}
      leftBtnClassName={'export-close'}
    >
      <div className={'export-success-message'}>You've successfully exported {exportCount} records.</div>
    </Popup>
  );
}

ExportPopupSucceedStep.propTypes = {
  exportCount: PropTypes.number.isRequired,
  handleClose: PropTypes.func.isRequired,
};

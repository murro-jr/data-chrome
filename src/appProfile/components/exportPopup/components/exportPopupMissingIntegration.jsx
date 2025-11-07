import './exportPopupMissingIntegration.css';

import PropTypes from 'prop-types';

import {Popup} from '../../popup/popup.jsx';

export function ExportPopupMissingIntegration({integrationName, handleClose, handleConfirmClick}) {
  return (
    <Popup
      title={'Export Results'}
      handleClose={handleClose}
      leftBtnTitle={'Cancel'}
      leftBtnClassName={'export-cancel'}
      handleLeftBtnClick={handleClose}
      rightBtnTitle={'Integrate Account'}
      rightBtnClassName={'export-confirm'}
      handleRightBtnClick={handleConfirmClick}
    >
      <div className={'export-popup-container'}>
        <div className={'export-popup-info'}>
          There was some issue with exporting to <span className={'integration-name'}>{integrationName}</span>
          <p className={'export-popup-info-more'}>Please integrate your account first to enable this feature</p>
        </div>
      </div>
    </Popup>
  );
}

ExportPopupMissingIntegration.propTypes = {
  integrationName: PropTypes.string.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleConfirmClick: PropTypes.func.isRequired,
};

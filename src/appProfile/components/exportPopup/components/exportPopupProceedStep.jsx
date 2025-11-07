import './exportPopupProceedStep.css';

import PropTypes from 'prop-types';
import {useContextSelector} from 'use-context-selector';

import {AccountType} from '../../../constants/accountType.js';
import {INFINITY_CREDITS} from '../../../constants/credits.js';
import {Context} from '../../../ContextWrapper.js';
import {calculateCompanyExports, calculatePeopleExports} from '../../../lib/user.js';
import {Popup} from '../../popup/popup.jsx';

export function ExportPopupProceedStep({exportCount, handleClose, handleConfirmClick}) {
  const {accountType, companyExportCount, companyExportUsed, contactExportCount, contactExportUsed} =
    useContextSelector(Context, (c) => c.user);

  const companyRecords = calculateCompanyExports(accountType, companyExportCount, companyExportUsed);
  const peopleRecords = calculatePeopleExports(accountType, contactExportCount, contactExportUsed);

  return (
    <Popup
      title={'Export Results'}
      handleClose={handleClose}
      leftBtnTitle={'Cancel'}
      leftBtnClassName={'export-cancel'}
      handleLeftBtnClick={handleClose}
      rightBtnTitle={'Confirm Export'}
      rightBtnClassName={'export-confirm'}
      handleRightBtnClick={handleConfirmClick}
    >
      <div className={'export-popup-first-step-container'}>
        <div className={'export-popup-first-step-info-block'}>
          <div className={'export-available'}>Available export balance</div>
          <div className={'export-record'}>
            Company Records:{' '}
            {companyExportCount === INFINITY_CREDITS ? (
              <div className={'export-record-value'}>Unlimited</div>
            ) : (
              <div className={'export-record-value'}>{companyRecords}</div>
            )}
          </div>
          <div className={'export-record'}>
            People Records:{' '}
            {contactExportCount === INFINITY_CREDITS ? (
              <div className={'export-record-value'}>Unlimited</div>
            ) : (
              <div className={'export-record-value'}>{peopleRecords}</div>
            )}
          </div>
        </div>

        <div className={'export-record-amount'}>
          You're about to export <span className={'record-amount'}>{exportCount} record</span>
          <p className={'export-record-amount-more'}>Do you wish to proceed?</p>
        </div>
      </div>
    </Popup>
  );
}

ExportPopupProceedStep.propTypes = {
  exportCount: PropTypes.number.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleConfirmClick: PropTypes.func.isRequired,
};

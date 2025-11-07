import './exportPopupLeadEngagement.css';

import PropTypes from 'prop-types';
import {useContextSelector} from 'use-context-selector';

import {Context} from '../../../ContextWrapper.js';
import {handleActiveCampaignSSO} from '../../../lib/activeCampaign.js';
import {Popup} from '../../popup/popup.jsx';

export function ExportPopupLeadEngagement({handleClose}) {
  const acUrl = useContextSelector(Context, (c) => c.user.acUrl);

  const handleProceedToLeadEngagement = async () => {
    await handleActiveCampaignSSO(acUrl);
    handleClose();
  };

  return (
    <Popup
      verticalAlign
      handleLeftBtnClick={handleClose}
      handleClose={handleClose}
      leftBtnTitle={'Cancel'}
      leftBtnClassName={'export-cancel'}
      title={'Proceed to Lead Engagement Module?'}
      titleClassName={'export-lead-engagement-title'}
      rightBtnTitle={'Proceed to Lead Engagement'}
      rightBtnClassName={'export-confirm'}
      handleRightBtnClick={handleProceedToLeadEngagement}
      noLineSeparator
    >
      <div className={'export-popup-lead-engagement-info'}>
        You'll be redirected to an <b>external module</b> Active Campaign, where you'll be able to:
      </div>
      <ul className={'export-popup-lead-engagement-list'}>
        <li>Manage your CRM</li>
        <li>Use labels, notes and reminders to manage your lead, lists and campaigns</li>
        <li>Set up sales engagement automation</li>
      </ul>
    </Popup>
  );
}

ExportPopupLeadEngagement.propTypes = {
  handleClose: PropTypes.func.isRequired,
};

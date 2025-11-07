import './profileHeaderBtnBlock.css';

import PropTypes from 'prop-types';
import {useContext, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {AccountType} from '../../../constants/accountType.js';
import {VIEW_EMAIL_COMPOSER, VIEW_PROFILE} from '../../../constants/views.js';
import {Context} from '../../../ContextWrapper.js';
import {ExportOptionsPopup} from './exportOptionsPopup.jsx';

export function ProfileHeaderBtnBlock({company = {}, people = {}, tab = 'company'}) {
  const setShortlistPopup = useContextSelector(Context, (c) => c.setShortlistPopup);
  const setExportPopup = useContextSelector(Context, (c) => c.setExportPopup);
  const setExportPopupLeadEngagement = useContextSelector(Context, (c) => c.setExportPopupLeadEngagement);
  const setPopupActive = useContextSelector(Context, (c) => c.setPopupActive);
  const setExportOption = useContextSelector(Context, (c) => c.setExportOption);

  const view = useContextSelector(Context, (c) => c.view);
  const setView = useContextSelector(Context, (c) => c.setView);
  const setPreviousView = useContextSelector(Context, (c) => c.setPreviousView);
  const selected = useContextSelector(Context, (c) => c.selected);
  const user = useContextSelector(Context, (c) => c.user);
  const popupActive = useContextSelector(Context, (c) => c.popupActive);
  const emailWriterData = useContextSelector(Context, (c) => c.emailWriterData);
  const setEmailWriterData = useContextSelector(Context, (c) => c.setEmailWriterData);

  const {accountType, acUrl} = user;

  const [exportOptionsPopupShown, setExportOptionsPopupShown] = useState(false);

  const viewProfile = view === VIEW_PROFILE;
  const item = tab === 'company' ? company : {...people, peopleCompanyId: people?.id};
  const email = tab === 'company' ? company?.email : people?.workEmail;

  const handleShortlistClick = () => {
    if (viewProfile || !!people?.id || selected?.length) {
      setShortlistPopup(true);
      setPopupActive(true);
      setExportPopup(false);
      setExportOptionsPopupShown(false);
    }
  };

  const handleExportClick = () => {
    if (viewProfile || !!people?.id || selected?.length) {
      if (accountType === AccountType.BUSINESS_SUBSCRIBER) {
        setExportOptionsPopupShown(!exportOptionsPopupShown);
      } else {
        setExportPopup(true);
        setPopupActive(true);
      }
      setShortlistPopup(false);
    }
  };

  const handleSendEmailClick = () => {
    if (!email) {
      return;
    }
    setPreviousView(VIEW_PROFILE);
    setEmailWriterData({...emailWriterData, email, tab, item});
    return view !== VIEW_EMAIL_COMPOSER && setView(VIEW_EMAIL_COMPOSER);
  };

  const handleDefaultExportClick = (option) => {
    setExportOption(option);
    setExportOptionsPopupShown(false);
    setExportPopup(true);
    setPopupActive(true);
  };

  const handleLeadEngagementClick = () => {
    setExportOptionsPopupShown(false);
    setExportPopupLeadEngagement(true);
    setPopupActive(true);
  };

  return (
    <div className={'profile-header-btn-block'}>
      <div className={'profile-header-btn-content'}>
        <div className={'profile-btn'} onClick={handleShortlistClick}>
          <img alt={'shortlist-btn'} src="/images/icons/add-shortlist.svg" />
          <div className={'profile-btn-label'}>{'Add to Shortlist'}</div>
        </div>
        <div className={'profile-btn'} onClick={handleExportClick}>
          <img alt={'export-btn'} src="/images/icons/export-leads.svg" />
          <div className={'profile-btn-label'}>{'Export Leads'}</div>
          {exportOptionsPopupShown && !popupActive && (
            <ExportOptionsPopup
              acUrl={acUrl}
              handleDefaultExportClick={handleDefaultExportClick}
              handleLeadEngagementClick={handleLeadEngagementClick}
            />
          )}
        </div>
        <div className={`profile-btn ${!email && 'profile-btn-disabled'}`} onClick={handleSendEmailClick}>
          <img alt={'mail-btn'} src="/images/icons/mail-send-line.svg" />
          <div className={'profile-btn-label'}>{'Send Email'}</div>
        </div>
      </div>
    </div>
  );
}

ProfileHeaderBtnBlock.propTypes = {
  company: PropTypes.object.isRequired,
  people: PropTypes.object.isRequired,
  tab: PropTypes.string,
};

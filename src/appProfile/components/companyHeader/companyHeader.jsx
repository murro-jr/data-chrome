import './companyHeader.css';

import PropTypes from 'prop-types';
import {Img} from 'react-image';

import {VIEW_INSIGHTS, VIEW_PEOPLE, VIEW_PROFILE} from '../../constants/views.js';
import {PeopleHeaderContent} from './components/peopleHeaderContent.jsx';
import {ProfileHeaderBtnBlock} from './components/profileHeaderBtnBlock.jsx';
import {ProfileHeaderContent} from './components/profileHeaderContent.jsx';
import {BookmarkFill, FileCheckFill, MailCheckFill} from '@thesgpgridapp/grid-icons';

export function CompanyHeader({company, view}) {
  const {logo, companyName, saved, exported, emailed} = company;

  const renderContent = () => {
    switch (view) {
      case VIEW_PROFILE:
        return (
          <>
            <ProfileHeaderContent company={company} />
            <ProfileHeaderBtnBlock company={company} />
          </>
        );

      case VIEW_INSIGHTS:
        return <div className={'header-insights'} />;
    }
  };

  return (
    <div className={'profile-header-container'}>
      <div className={'profile-header-title-block'}>
        <div className={'profile-header-title-logo'}>
          <Img
            src={logo ? [logo, '/images/img-placeholder.png'] : ['/images/img-placeholder.png']}
            alt="company-logo"
            className={'profile-header-logo'}
          />
          <div className={'profile-header-title'}>{companyName}</div>
        </div>
        <div className={'profile-header-status'}>
          {saved && (
            <div className={'profile-header-status-icon'}>
              <BookmarkFill width={16} height={16} viewBox={'0 0 20 20'} color={'#13976C'} />
            </div>
          )}
          {exported && (
            <div className={'profile-header-status-icon'}>
              <FileCheckFill width={16} height={16} viewBox={'0 0 20 20'} color={'#13976C'} />
            </div>
          )}
          {emailed && (
            <div className={'profile-header-status-icon'}>
              <MailCheckFill width={16} height={16} viewBox={'0 0 20 20'} color={'#13976C'} />
            </div>
          )}
        </div>
      </div>
      {renderContent()}
    </div>
  );
}

CompanyHeader.propTypes = {
  company: PropTypes.object.isRequired,
  view: PropTypes.string.isRequired,
};

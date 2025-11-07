import './companyHeader.css';

import PropTypes from 'prop-types';
import {useState} from 'react';

import {Button} from '../../../common/components/button/button.jsx';
import {ProfileHeaderBtnBlock} from './components/profileHeaderBtnBlock.jsx';
import {INFINITY_CREDITS} from '../../constants/credits.js';
import {BookmarkFill, FileCheckFill, MailCheckFill} from '@thesgpgridapp/grid-icons';

function generateInitialsSVG(initials) {
  return (
    <svg width="55" height="55" xmlns="http://www.w3.org/2000/svg">
      <circle cx="27.5" cy="27.5" r="25" fill="#D9D9D9" />
      <text
        x="50%"
        y="50%"
        fontSize="16"
        fill="#26345E"
        textAnchor="middle"
        dominantBaseline="middle"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        {initials}
      </text>
    </svg>
  );
}

export function PeopleHeader({people, credit, creditMonthly, handleViewEmail}) {
  const {id, fullName, jobTitle, workEmail, validity, saved, exported, emailed} = people;
  const validated = validity === 'VALIDATED';
  const emailBtnEnabled =
    !!workEmail?.length &&
    (credit > 0 || credit === INFINITY_CREDITS || creditMonthly === INFINITY_CREDITS || creditMonthly === 0);

  const initials = fullName
    .split(' ')
    .map((word) => word[0])
    .join('');

  const handleViewEmailClick = async () => {
    await handleViewEmail(id);
  };

  return (
    <div className={'profile-header-container'}>
      <div className={'people-header-title-block'}>
        <div className={'people-header-display-icons'}>
          {generateInitialsSVG(initials)}
          <div className={'people-header-status'}>
            {saved && (
              <div className={'people-header-status-icon'}>
                <BookmarkFill width={16} height={16} viewBox={'0 0 20 20'} color={'#13976C'} />
              </div>
            )}
            {exported && (
              <div className={'people-header-status-icon'}>
                <FileCheckFill width={16} height={16} viewBox={'0 0 20 20'} color={'#13976C'} />
              </div>
            )}
            {emailed && (
              <div className={'people-header-status-icon'}>
                <MailCheckFill width={16} height={16} viewBox={'0 0 20 20'} color={'#13976C'} />
              </div>
            )}
          </div>
        </div>
        <div className={'people-header-title'}>{fullName}</div>
        <div className={'people-header-subtitle'}>{jobTitle}</div>
        <div className={'person-item-email-block'}>
          {Boolean(workEmail) && workEmail !== '***' ? (
            <>
              {!!validated && <img src="/images/icons/validated.svg" />}
              <img src="/images/icons/email-small.svg" />
              <div className={`person-item-work-email ${!saved && !exported && 'person-item-email-long'}`}>
                {workEmail}
              </div>
            </>
          ) : (
            <>
              {Boolean(workEmail) && (
                <>
                  {!!validated && <img src="/images/icons/validated.svg" />}
                  <img src="/images/icons/email-small.svg" />
                </>
              )}
              <Button
                enabled={emailBtnEnabled}
                text={!workEmail?.length ? 'No Email' : 'View email'}
                className={'person-item-email-btn'}
                disabledClassName={'person-item-email-btn-disabled'}
                onClick={handleViewEmailClick}
              />
            </>
          )}
        </div>
      </div>
      <ProfileHeaderBtnBlock people={people} tab={'people'} />
    </div>
  );
}

PeopleHeader.propTypes = {
  people: PropTypes.object.isRequired,
  credit: PropTypes.number.isRequired,
  creditMonthly: PropTypes.number.isRequired,
  handleViewEmail: PropTypes.func.isRequired,
};

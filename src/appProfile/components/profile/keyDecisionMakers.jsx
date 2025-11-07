import './keyDecisionMakers.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Context} from '../../ContextWrapper.js';
import {viewEmail} from '../../lib/user.js';
import {checkComponentVisibility} from '../../util/helpers.js';
import {KeyPersonItem} from './keyPersonItem.jsx';
import {AccountType} from '../../constants/accountType.js';
import {VIEW_EMAIL_COMPOSER, VIEW_PROFILE} from '../../constants/views.js';

const keyDecisionSeniority = [
  'founder & owner',
  'c suite',
  'director',
  'vp',
  'general manager / country manager',
  'cto',
  'ceo',
  'head',
];

const filterKeyPpl = (list) =>
  list?.length ? list.filter((i) => keyDecisionSeniority.includes(i?.jobSeniority?.toLowerCase())) : [];

export function KeyDecisionMakers({company}) {
  const {peopleData, companyName} = company;
  const peopleList = peopleData?.peopleList;

  const credit = useContextSelector(Context, (c) => c.user?.credit);
  const creditMonthly = useContextSelector(Context, (c) => c.user?.creditMonthly);
  const accountType = useContextSelector(Context, (c) => c.user?.accountType);
  const setUserCredit = useContextSelector(Context, (c) => c.setUserCredit);
  const setPopupActive = useContextSelector(Context, (c) => c.setPopupActive);
  const popupActive = useContextSelector(Context, (c) => c.popupActive);
  const setUpgradePlanPopup = useContextSelector(Context, (c) => c.setUpgradePlanPopup);
  const setPreviousView = useContextSelector(Context, (c) => c.setPreviousView);
  const setView = useContextSelector(Context, (c) => c.setView);
  const view = useContextSelector(Context, (c) => c.view);
  const emailWriterData = useContextSelector(Context, (c) => c.emailWriterData);
  const setEmailWriterData = useContextSelector(Context, (c) => c.setEmailWriterData);

  const isFree = accountType === AccountType.FREE;

  const [list, setList] = useState(filterKeyPpl(peopleList));
  const [viewMorePresent, setViewMorePresent] = useState(isFree && list?.length > 4);

  useEffect(() => {
    setList(filterKeyPpl(peopleList));
    setViewMorePresent(isFree && list?.length > 4);
  }, [peopleList]);

  const handleViewEmail = async (id) => {
    const response = await viewEmail(id);
    if (response?.success) {
      const newList = [...list];
      newList.forEach((i) => {
        if (i.id === id) {
          i.workEmail = response.content;
        }
      });
      setList(newList);
      setUserCredit(credit - 1);
    } else if (response?.msg === 'NOT_ENOUGH_CREDIT') {
      openUpgradePlan();
    }
  };

  if (!checkComponentVisibility(list)) {
    return null;
  }

  const openUpgradePlan = () => {
    setUpgradePlanPopup(true);
    setPopupActive(true);
  };

  const handleSendEmail = (person) => {
    const {fullName, jobTitle, linkedinUrl, id, countryName} = person;
    const item = {
      person: fullName,
      jobTitle,
      linkedinUrl,
      peopleCompanyId: id,
      location: countryName,
      companyName,
    };
    setPreviousView(VIEW_PROFILE);
    setEmailWriterData({...emailWriterData, email: person?.workEmail, tab: 'people', item});
    return view !== VIEW_EMAIL_COMPOSER && setView(VIEW_EMAIL_COMPOSER);
  };

  return (
    <div className={`key-decision-makers-container ${popupActive ? 'popup-active' : ''}`}>
      <p className={'key-decision-makers-title'}>Key Decision Makers ({list?.length})</p>
      <div className={'key-decision-makers-list'}>
        {list
          .filter((i, j) => (isFree ? j < 4 : true))
          .map((i, j) => (
            <KeyPersonItem
              key={j}
              person={i}
              accountType={accountType}
              handleViewEmail={handleViewEmail}
              credit={credit}
              creditMonthly={creditMonthly}
              sendEmail={handleSendEmail}
            />
          ))}
      </div>
      {viewMorePresent && (
        <>
          <div className="key-decision-list-separator" />
          <div className="key-decision-list-view-all" onClick={() => openUpgradePlan()}>
            <div className="view-all-label">{`Upgrade to view all ${list?.length} people`}</div>
            <img alt={'lock-icon'} className="view-all-lock" src="/images/icons/lock.svg" />
          </div>
        </>
      )}
    </div>
  );
}

KeyDecisionMakers.propTypes = {
  company: PropTypes.object.isRequired,
};

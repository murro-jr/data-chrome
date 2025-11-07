import './peopleList.css';

import PropTypes from 'prop-types';
import {useContextSelector} from 'use-context-selector';

import {Button} from '../../../common/components/button/button.jsx';
import {CLIENT_URL} from '../../../common/constants/env.js';
import {openLink} from '../../../common/util/helpers.js';
import {Context} from '../../ContextWrapper.js';
import {PersonItem} from './personItem.jsx';
import {VIEW_EMAIL_COMPOSER, VIEW_PEOPLE} from '../../constants/views.js';

export function PeopleList({
  credit,
  creditMonthly,
  accountType,
  urlName,
  list,
  selected,
  setSelected,
  handleViewEmail,
}) {
  const handleViewMoreClick = () => openLink({href: `${CLIENT_URL}/company/${urlName}`});
  const popupActive = useContextSelector(Context, (c) => c.popupActive);
  const setPreviousView = useContextSelector(Context, (c) => c.setPreviousView);
  const emailWriterData = useContextSelector(Context, (c) => c.setEmailWriterData);
  const setEmailWriterData = useContextSelector(Context, (c) => c.setEmailWriterData);
  const setView = useContextSelector(Context, (c) => c.setView);
  const view = useContextSelector(Context, (c) => c.view);
  const companyName = useContextSelector(Context, (c) => c.company?.companyName);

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
    setPreviousView(VIEW_PEOPLE);
    setEmailWriterData({...emailWriterData, email: person?.workEmail, tab: 'people', item});
    return view !== VIEW_EMAIL_COMPOSER && setView(VIEW_EMAIL_COMPOSER);
  };

  return (
    <div className={`people-list-wrapper ${popupActive && 'popup-active'}`}>
      <div className={'people-list-content'}>
        {list
          .filter((_, i) => i < 5)
          .map((i, j) => (
            <PersonItem
              key={j}
              accountType={accountType}
              credit={credit}
              creditMonthly={creditMonthly}
              person={i}
              setSelected={setSelected}
              selected={selected}
              handleViewEmail={handleViewEmail}
              sendEmail={handleSendEmail}
            />
          ))}
      </div>
      <div className={'people-list-btn-block'} onClick={handleViewMoreClick}>
        {list.length > 5 && <Button className={'people-list-btn'} text={'View more'} />}
        <img className={'people-list-icon'} src="/images/icons/chevron-view-more.svg" />
      </div>
    </div>
  );
}

PeopleList.propTypes = {
  accountType: PropTypes.string.isRequired,
  credit: PropTypes.number.isRequired,
  urlName: PropTypes.string.isRequired,
  list: PropTypes.arrayOf(PropTypes.object).isRequired,
  selected: PropTypes.arrayOf(PropTypes.string).isRequired,
  setSelected: PropTypes.func.isRequired,
  handleViewEmail: PropTypes.func.isRequired,
};

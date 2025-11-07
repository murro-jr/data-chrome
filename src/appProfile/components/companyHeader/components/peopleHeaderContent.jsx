import './peopleHeaderContent.css';

import PropTypes from 'prop-types';

import {formatCountries} from '../../../util/helpers.js';

export function PeopleHeaderContent({company}) {
  const {
    companyName,
    peopleData: {peopleCount, countryBasedInList},
  } = company;

  return (
    <div className={'people-header-content'}>
      {companyName} has a total of <span className={'red'}>{peopleCount} people</span>{' '}
      {formatCountries(countryBasedInList)}
    </div>
  );
}

PeopleHeaderContent.propTypes = {
  company: PropTypes.object.isRequired,
};

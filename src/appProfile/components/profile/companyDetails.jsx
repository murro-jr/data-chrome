import './companyDetails.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Context} from '../../ContextWrapper.js';
import {
  checkComponentVisibility,
  formatCompanySize,
  formatCountriesOfOperation,
  formatYearFounded,
} from '../../util/helpers.js';
import {ProfileDataRow} from './profileDataRow.jsx';
import {ProfileDataRowTags} from './profileDataRowTags.jsx';

export function CompanyDetails({company}) {
  const {
    headquarter,
    companyType,
    globalHeadcountAbsolute,
    yearFounded,
    companyAge,
    address,
    inhouseIndustry,
    companyPresences,
  } = company;

  if (
    !checkComponentVisibility(
      headquarter,
      companyType,
      globalHeadcountAbsolute,
      yearFounded,
      companyAge,
      address,
      inhouseIndustry,
      companyPresences,
    )
  ) {
    return null;
  }

  const [industryItems, setIndustryItems] = useState(inhouseIndustry ? inhouseIndustry.map(({name}) => name) : []);
  const popupActive = useContextSelector(Context, (c) => c.popupActive);

  useEffect(() => {
    setIndustryItems(inhouseIndustry ? inhouseIndustry.map(({name}) => name) : []);
  }, [inhouseIndustry]);

  return (
    <div className={`company-details-container ${popupActive ? 'popup-active' : ''}`}>
      <p className={'company-details-title'}>Company Details</p>
      <div className={'company-details-list'}>
        <ProfileDataRow title={'Headquarters:'} text={headquarter} />
        <ProfileDataRow title={'Company Type:'} text={companyType} />
        <ProfileDataRow title={'Company Size:'} text={formatCompanySize(globalHeadcountAbsolute)} />
        <ProfileDataRow title={'Headquarters:'} text={formatYearFounded(yearFounded, companyAge)} />
        <ProfileDataRow title={'Address:'} text={address} />
        <ProfileDataRowTags title={'Industry:'} items={industryItems} />
        <ProfileDataRow title={'Countries of Operation:'} text={formatCountriesOfOperation(companyPresences)} />
      </div>
    </div>
  );
}

CompanyDetails.propTypes = {
  company: PropTypes.object.isRequired,
};

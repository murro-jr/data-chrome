import {RegExps} from '../../common/constants/regExps.js';

export function formatLink(link) {
  if (!link || typeof link !== 'string') return null;

  const matchResult = link.match(RegExps.LINK_FORMAT);

  return matchResult?.length ? matchResult[1] : link;
}

export function formatCountries(countryBasedInList) {
  if (!countryBasedInList?.length) return '';

  const countries = countryBasedInList.map((i) => i.label);

  if (countries.length <= 2) {
    return `across ${countries.join(' and ')}`;
  }

  const otherCount = countries.length - 2;
  const ending = otherCount > 1 ? 'countries' : 'country';
  return `across ${countries[0]}, ${countries[1]} and ${otherCount} other ${ending}`;
}

export function formatCompanySize(globalHeadcountAbsolute) {
  return globalHeadcountAbsolute ? `${globalHeadcountAbsolute}+ Employees` : '';
}

export function formatYearFounded(yearFounded, companyAge) {
  return yearFounded && companyAge ? `${yearFounded} (${companyAge} years)` : '';
}

export function formatCountriesOfOperation(companyPresences) {
  return companyPresences?.length ? companyPresences.join(', ') : '';
}

export function checkComponentVisibility(...params) {
  for (const param of params) {
    if (Boolean(param?.length)) {
      return true;
    }
  }
}

import {API_HOST} from '../../common/constants/env.js';
import {handleFetch} from '../../common/util/fetch.js';
import {openLink} from '../../common/util/helpers.js';
import {ExportOptions} from '../constants/exportOptions.js';

export async function exportPeople(selected, option) {
  let url = '/api/extension/people/export';
  if (option !== ExportOptions.CSV) {
    url = `/api/extension/${option}/people/export`;
  }

  const response = await handleFetch({method: 'POST', url: url, body: {selected}});
  if (response?.file) {
    openLink({
      href: `${API_HOST}/api/public/${response.file}`,
      download: response.file,
    });
  }
  return response;
}

export async function exportPeople2LeadEngagement(selected) {
  return handleFetch({method: 'POST', url: '/api/extension/active-campaign/people/export', body: {selected}});
}

export async function fetchPeople(filters, urlName) {
  const response = await handleFetch({
    url: `/api/extension/people/search/${urlName}`,
    method: 'POST',
    body: createBody(filters),
  });

  if (response?.success) {
    return response.people;
  }
}

function createBody(filters = {}) {
  const body = {};

  if (filters.emailValidity) {
    body.emailValidity = filters.emailValidity;
  }

  if (filters.countryBasedIn && filters.countryBasedIn.length) {
    body.countryBasedIn = filters.countryBasedIn;
  }

  if (filters.jobTitle && filters.jobTitle.length) {
    body.jobTitle = filters.jobTitle;
  }

  if (filters.personnelName && filters.personnelName.length) {
    body.personnelName = filters.personnelName;
  }

  if (filters.jobFunction && filters.jobFunction.length) {
    body.jobFunction = filters.jobFunction;
  }

  if (filters.jobSeniority && filters.jobSeniority.length) {
    body.jobSeniority = filters.jobSeniority;
  }

  return body;
}

import {API_HOST} from '../../common/constants/env.js';
import {handleFetch} from '../../common/util/fetch.js';
import {openLink} from '../../common/util/helpers.js';
import {ExportOptions} from '../constants/exportOptions.js';

export async function fetchCompany(url) {
  const response = await handleFetch({method: 'GET', url: '/api/extension/company', body: {url}});
  return response?.company;
}

export async function exportCompany(companyId, option) {
  let url = '/api/extension/company/export';
  if (option !== ExportOptions.CSV) {
    url = `/api/extension/${option}/company/export`;
  }

  const response = await handleFetch({
    method: 'POST',
    url: url,
    body: {selected: [companyId]},
  });
  if (response?.file) {
    openLink({
      href: `${API_HOST}/api/public/${response.file}`,
      download: response.file,
    });
  }
  return response;
}

export async function saveShortlists(lists, type, selected, exportToLeadEngagement) {
  const body = {
    lists,
    type,
    selected,
    exportToLeadEngagement,
  };

  const response = await handleFetch({url: '/api/extension/shortlist/', method: 'POST', body});

  const {success, shortlists, tags, msg: errorMsg, status: errorStatusCode} = response;
  if (success) {
    return {shortlists, tags};
  } else {
    return {errorMsg, errorStatusCode};
  }
}

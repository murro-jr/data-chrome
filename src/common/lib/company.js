import {handleFetch} from '../util/fetch.js';

export async function fetchCompany(url) {
  const response = await handleFetch({method: 'GET', url: '/api/extension/company', body: {url}});

  return response?.company;
}

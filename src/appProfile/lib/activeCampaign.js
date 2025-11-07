import {getIP} from 'qiao-get-ip';

import {handleFetch} from '../../common/util/fetch.js';
import {openLink} from '../../common/util/helpers.js';

export async function handleActiveCampaignSSO(acUrl) {
  // @TODO remove next line for stage / prod environments
  const ip = await getIP();

  const response = await handleFetch({
    method: 'POST',
    url: '/api/extension/active-campaign/sso',
    headers: {'x-forwarded-for': ip},
  });
  if (response?.success && response?.payload) {
    openLink({href: `${acUrl}/admin/main.php?_ssot=${response.payload}`});
  }
}

export async function exportCompany2LeadEngagement(companyId) {
  return handleFetch({
    method: 'POST',
    url: '/api/extension/active-campaign/company/export',
    body: {selected: [companyId]},
  });
}

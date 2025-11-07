import {handleFetch} from '../../common/util/fetch.js';

export async function saveExtensionSettings({linkedinEnabled, otherEnabled, excludedSites}) {
  const response = await handleFetch({
    method: 'PUT',
    url: '/api/extension/user/settings',
    body: {
      linkedinEnabled,
      otherEnabled,
      excludedSites,
    },
  });

  if (response?.success) {
    return response.user;
  }

  return null;
}

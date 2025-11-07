import {StorageNames} from '../../common/constants/storageNames.js';
import {handleFetch} from '../../common/util/fetch.js';
import {getValueFromStorage, setValueToStorage} from '../../common/util/storage.js';
import {AccountOptions, AccountType} from '../constants/accountType.js';
import {INFINITY_CREDITS} from '../constants/credits.js';

export async function fetchUser() {
  // const storedUser = await getValueFromStorage(StorageNames.GRID_USER, true);
  // if (storedUser) {
  //   return storedUser;
  // }

  const response = await handleFetch({method: 'GET', url: '/api/extension/user'});
  if (response?.success) {
    console.log('gonna stringify', response.user, JSON.stringify(response.user));
    await setValueToStorage(StorageNames.GRID_USER, response.user);
    return response.user;
  }

  return null;
}

export async function viewEmail(id) {
  return handleFetch({
    method: 'PUT',
    url: '/api/extension/user/view-email',
    body: {id, type: 'STAFF_EMAIL', source: 'CHROME_EXTENSION'},
  });
}

export async function updateChromeExtensionUse() {
  return handleFetch({
    method: 'PUT',
    url: '/api/extension/user/chrome-use',
  });
}

export function calculateCompanyExports(accountType, companyExportCount, companyExportUsed) {
  const options = AccountOptions[accountType];
  if (!options.companyExportEnabled) {
    return '-';
  }
  const value = companyExportCount - companyExportUsed;
  if (value < 0 && companyExportCount !== INFINITY_CREDITS) {
    return 0;
  }
  return value;
}

export function calculatePeopleExports(accountType, contactExportCount, contactExportUsed) {
  const options = AccountOptions[accountType];
  if (!options.peopleExportEnabled) {
    return '-';
  }
  const value = contactExportCount - contactExportUsed;
  if (value < 0 && contactExportCount !== INFINITY_CREDITS) {
    return 0;
  }
  return value;
}

export function checkIsAccountFree(accountType) {
  return accountType === AccountType.FREE;
}

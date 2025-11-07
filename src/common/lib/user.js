import {StorageNames} from '../constants/storageNames.js';
import {handleFetch} from '../util/fetch.js';
import {getValueFromStorage, setValueToStorage} from '../util/storage.js';

export async function fetchUser() {
  const storedUser = await getValueFromStorage(StorageNames.GRID_USER, true);
  if (storedUser) {
    return storedUser;
  }

  const response = await handleFetch({method: 'GET', url: '/api/extension/user'});
  if (response?.success) {
    console.log('gonna stringify', response.user, JSON.stringify(response.user));
    await setValueToStorage(StorageNames.GRID_USER, response.user);
    return response.user;
  }

  return null;
}

import {useEffect, useState} from 'react';
import {createContext} from 'use-context-selector';

import {StorageNames} from '../common/constants/storageNames.js';
import {fetchUser} from '../common/lib/user.js';
import {setValueToStorage} from '../common/util/storage.js';
import {VIEW_EXTENSIONS, VIEW_LOGIN, VIEW_ONBOARDING} from './constants/views.js';

export const Context = createContext({
  view: VIEW_ONBOARDING,
  setView: () => null,

  isAuth: false,
  setIsAuth: () => null,

  user: {},
  setUser: () => null,
  refreshUser: () => null,
});

export const ContextWrapper = ({children}) => {
  const [view, setView] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState({});

  const setUser2storage = (user) => {
    setUser(user);
    setValueToStorage(StorageNames.GRID_USER, user);
  };

  const refreshUser = async () => {
    const user = await fetchUser();
    setUser(user || {});
    setIsAuth(Boolean(user));
  };

  useEffect(() => {
    if (!isAuth && view !== VIEW_LOGIN) {
      setView(VIEW_LOGIN);
    } else if (isAuth && view === VIEW_LOGIN) {
      setView(VIEW_EXTENSIONS);
    }
  }, [isAuth]);

  useEffect(() => {
    (async () => {
      const {gridOnboarding} = await chrome.storage.local.get(['gridOnboarding']);
      const user = await fetchUser();
      console.log(user, typeof user);

      setUser(user || {});
      setIsAuth(Boolean(user));

      if (gridOnboarding !== 'true') {
        setView(VIEW_ONBOARDING);
      } else {
        setView(VIEW_EXTENSIONS);
      }
    })();
  }, []);

  return (
    <Context.Provider
      value={{
        view,
        setView,
        isAuth,
        setIsAuth,
        user,
        setUser: setUser2storage,
        refreshUser,
      }}
    >
      {children}
    </Context.Provider>
  );
};

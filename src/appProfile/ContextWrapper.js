import {useEffect, useState} from 'react';
import Url from 'url-parse';
import {createContext} from 'use-context-selector';

import {RegExps} from '../common/constants/regExps.js';
import {StorageNames} from '../common/constants/storageNames.js';
import {setValueToStorage} from '../common/util/storage.js';
import {ExportOptions} from './constants/exportOptions.js';
import {VIEW_LOADING, VIEW_NOT_FOUND, VIEW_PEOPLE, VIEW_PROFILE} from './constants/views.js';
import {fetchCompany} from './lib/company.js';
import {fetchHubspotAccount, fetchSalesforceAccount, fetchUser} from './lib/user.js';

export const Context = createContext({
  view: VIEW_LOADING,
  setView: () => null,

  previousView: VIEW_LOADING,
  setPreviousView: () => null,

  isAuth: false,
  setIsAuth: () => null,

  user: {},
  setUser: () => null,
  refreshUser: () => null,
  setUserCredit: () => null,
  setAiTokens: () => null,

  company: {},
  setCompany: () => null,
  personnel: {},
  setPersonnel: () => null,

  shortlistPopup: false,
  setShortlistPopup: () => null,

  exportPopup: false,
  setExportPopup: () => null,

  exportPopupLeadEngagement: false,
  setExportPopupLeadEngagement: () => null,

  upgradePlanPopup: false,
  setUpgradePlanPopup: () => null,

  popupActive: false,
  setPopupActive: () => null,

  showEmailOptions: false,
  setShowEmailOptions: () => null,

  selected: [],
  setSelected: () => null,

  exportOption: ExportOptions.CSV,
  setExportOption: () => null,

  integrations: {
    salesforceAccount: null,
    hubspotAccount: null,
  },
  setIntegrations: () => null,

  emailWriterData: {},
  setEmailWriterData: () => null,
});

let loadedOrigin = '';

export const ContextWrapper = ({children}) => {
  const [view, setView] = useState(VIEW_LOADING);
  const [previousView, setPreviousView] = useState(VIEW_LOADING);
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState({});
  const [company, setCompany] = useState({});
  const [personnel, setPersonnel] = useState({});
  const [shortlistPopup, setShortlistPopup] = useState(false);
  const [exportPopup, setExportPopup] = useState(false);
  const [exportPopupLeadEngagement, setExportPopupLeadEngagement] = useState(false);
  const [upgradePlanPopup, setUpgradePlanPopup] = useState(false);
  const [popupActive, setPopupActive] = useState(false);
  const [showEmailOptions, setShowEmailOptions] = useState(false);
  const [selected, setSelected] = useState([]);
  const [exportOption, setExportOption] = useState(ExportOptions.CSV);
  const [integrations, setIntegrations] = useState({});
  const [emailWriterData, setEmailWriterData] = useState({});

  const updateCompany = async ({origin, pathname}) => {
    setView(VIEW_LOADING);

    const company = await fetchCompany(origin);
    if (!company) {
      return setView(VIEW_NOT_FOUND);
    }

    let view = VIEW_PROFILE;
    if (!!pathname && RegExps.LINKEDIN_PEOPLE.test(pathname)) {
      const {
        peopleData: {peopleList},
      } = company;
      const people = peopleList.find((people) => people['linkedinUrl'].includes(pathname));
      if (!!people) {
        setPersonnel(people);
        view = VIEW_PEOPLE;
      }
    } else {
      setPersonnel({});
    }

    setCompany(company);
    setView(view);
    setSelected([]);
  };

  chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
    if ((info.status !== 'complete' && tab?.status !== 'complete') || !tab?.active) {
      return;
    }

    const url = new Url(tab.url);
    let newOrigin = url.origin;

    if (url.origin === 'https://www.linkedin.com') {
      const matches = url.pathname.match(RegExps.LINKEDIN_COMPANY_PART);
      if (matches?.length > 1) {
        newOrigin = url.origin + matches[1];
      } else if (RegExps.LINKEDIN_PEOPLE.test(url.pathname)) {
        newOrigin = url.origin + url.pathname;
      }
    }

    if (newOrigin === loadedOrigin) {
      return;
    }

    loadedOrigin = newOrigin;
    await updateCompany({origin: newOrigin, pathname: url.pathname.replace(/\/$/, '')});
  });

  const setUser2storage = (user) => {
    setUser(user);
    setValueToStorage(StorageNames.GRID_USER, user);
  };

  const refreshUser = async () => {
    const user = await fetchUser();
    setUser(user || {});
    setIsAuth(Boolean(user));
  };

  const setUserCredit = (credit) => {
    const newUser = {...user};
    newUser.credit = credit;
    setUser(newUser);
  };

  const setAiTokens = (tokens) => {
    const newUser = {...user};
    newUser.aiTokensUsed = tokens;
    setUser(newUser);
  };

  useEffect(() => {
    (async () => {
      const user = await fetchUser();

      setUser(user || {});
      setIsAuth(Boolean(user));

      setIntegrations({
        salesforceAccount: user?.salesforceAccount || null,
        hubspotAccount: user?.hubspotAccount || null,
      });

      const tabs = await chrome.tabs.query({active: true, lastFocusedWindow: true});

      if (tabs[0]?.url) {
        const url = new Url(tabs[0].url);
        let origin = url.origin;

        if (url.origin === 'https://www.linkedin.com') {
          const matches = url.pathname.match(RegExps.LINKEDIN_COMPANY_PART);
          if (matches?.length > 1) {
            origin = url.origin + matches[1];
          } else if (RegExps.LINKEDIN_PEOPLE.test(url.pathname)) {
            origin = url.origin + url.pathname;
          }
        }

        loadedOrigin = origin;
        await updateCompany({origin: origin, pathname: url.pathname.replace(/\/$/, '')});
      } else {
        setView(VIEW_NOT_FOUND);
      }
    })();
  }, []);

  return (
    <Context.Provider
      value={{
        view,
        setView,
        previousView,
        setPreviousView,
        isAuth,
        setIsAuth,
        user,
        setUser: setUser2storage,
        refreshUser,
        setUserCredit,
        setAiTokens,
        company,
        setCompany,
        personnel,
        setPersonnel,
        shortlistPopup,
        setShortlistPopup,
        exportPopup,
        setExportPopup,
        exportPopupLeadEngagement,
        setExportPopupLeadEngagement,
        upgradePlanPopup,
        setUpgradePlanPopup,
        showEmailOptions,
        setShowEmailOptions,
        popupActive,
        setPopupActive,
        selected,
        setSelected,
        exportOption,
        setExportOption,
        integrations,
        setIntegrations,
        emailWriterData,
        setEmailWriterData,
      }}
    >
      {children}
    </Context.Provider>
  );
};

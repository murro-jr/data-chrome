import {CookieNames} from '../common/constants/cookieNames.js';
import {StorageNames} from '../common/constants/storageNames.js';
import {fetchUser} from '../common/lib/user.js';
import {getCookie, removeCookie} from '../common/util/cookie.js';
import {getValueFromStorage, setValueToStorage} from '../common/util/storage.js';

let _user = null;

const {matches, js, css} = chrome.runtime.getManifest().content_scripts[0];
const [renderBtn, removeBtn] = js;
const [styles] = css;

const CHROME_TAB_REGEX = /^(chrome|chrome-extension):\/\//gi;
const LINKEDIN_REGEX = /^https:\/\/www.linkedin.com\//;

const getDomain = (url) => {
  url = url.toLowerCase();
  url = url.replace(/(https?:\/\/)?(www.)?/i, '');
  url = url.split('.');
  url = url.slice(url.length - 2).join('.');

  if (url.indexOf('/') !== -1) {
    return url.split('/')[0];
  }

  return url;
};

const renderOrRemoveBtn = async (tab) => {
  if (!tab.url || tab.url.match(CHROME_TAB_REGEX)) {
    return;
  }

  let script = removeBtn;

  const token = await getCookie(CookieNames.AUTH_TOKEN);
  if (token && !_user) {
    const storageUser = await getValueFromStorage(StorageNames.GRID_USER, true);
    if (storageUser) {
      _user = storageUser;
    } else {
      const user = await fetchUser();
      if (!user) {
        await removeCookie(CookieNames.AUTH_TOKEN);
      }

      await setValueToStorage(StorageNames.GRID_USER, user);
      _user = user;
    }
  }

  if (_user?.extensionSettings) {
    const {linkedinEnabled, otherEnabled, excludedSites} = _user.extensionSettings;

    const isTabLinkedin = tab.url.match(LINKEDIN_REGEX);

    if (isTabLinkedin) {
      if (linkedinEnabled) {
        script = renderBtn;
      }
    } else if (otherEnabled) {
      const excludedDomains = excludedSites.map(getDomain);
      const tabDomain = getDomain(tab.url);
      if (!excludedDomains.includes(tabDomain)) {
        script = renderBtn;
      }
    }
  }

  if (script === removeBtn) {
    // close panel if open
    await chrome.sidePanel.setOptions({enabled: false});
    await chrome.sidePanel.setOptions({enabled: true});
  }

  chrome.scripting.executeScript({
    files: [script],
    injectImmediately: true,
    target: {tabId: tab.id},
  });
  chrome.scripting.insertCSS({
    files: [styles],
    target: {tabId: tab.id},
  });
};

const onChangedCookiesHandler = async ({cookie: {name}}) => {
  if (name !== CookieNames.AUTH_TOKEN) {
    return;
  }

  const user = await fetchUser();

  if (!user) {
    await removeCookie(CookieNames.AUTH_TOKEN);
  }

  await setValueToStorage(StorageNames.GRID_USER, user);

  _user = user;

  for (const tab of await chrome.tabs.query({url: matches})) {
    await renderOrRemoveBtn(tab);
  }
};

const onCreateTabHandler = async (tab) => {
  await renderOrRemoveBtn(tab);
};

const onUpdateTabHandler = async (tabId, {url, status}, tab) => {
  if (status !== 'complete' && tab?.status !== 'complete') {
    return;
  }

  await renderOrRemoveBtn(tab);
};

const onActivateTabHandler = async ({tabId}) => {
  const tab = await chrome.tabs.get(tabId);

  await chrome.sidePanel.setOptions({
    enabled: false,
  });
  await chrome.sidePanel.setOptions({
    enabled: true,
  });

  if (!tab?.url || tab.url.match(CHROME_TAB_REGEX)) {
    return;
  }
  await renderOrRemoveBtn(tab);
};

const onInstalledHandler = async () => {
  await chrome.storage.session.setAccessLevel({accessLevel: 'TRUSTED_AND_UNTRUSTED_CONTEXTS'});
  await chrome.sidePanel.setOptions({path: 'profile.html'});
  await onChangedCookiesHandler({cookie: {name: CookieNames.AUTH_TOKEN}});
};

const onMessageHandler = async (message, sender) => {
  switch (message.type) {
    case 'OPEN_POPUP':
      await chrome.sidePanel.open({tabId: sender.tab.id});
      break;

    case 'CLOSE_POPUP':
      await chrome.sidePanel.setOptions({enabled: false});
      await chrome.sidePanel.setOptions({enabled: true});
      break;
  }
};

const onStorageChangedHandler = async (changes, area) => {
  if (area !== 'session') {
    return;
  }

  if (!changes[StorageNames.GRID_USER]?.newValue) {
    return;
  }

  let user = -1;
  try {
    user = JSON.parse(changes[StorageNames.GRID_USER].newValue);
  } catch (e) {
    console.error(`can't parse new storage user`, changes[StorageNames.GRID_USER].newValue);
  }

  if (user !== -1) {
    _user = user;

    for (const tab of await chrome.tabs.query({url: matches})) {
      await renderOrRemoveBtn(tab);
    }
  }
};

chrome.runtime.onInstalled.addListener(onInstalledHandler);

chrome.cookies.onChanged.addListener(onChangedCookiesHandler);

chrome.tabs.onUpdated.addListener(onUpdateTabHandler);

chrome.tabs.onActivated.addListener(onActivateTabHandler);

chrome.tabs.onCreated.addListener(onCreateTabHandler);

chrome.runtime.onMessage.addListener(onMessageHandler);

chrome.storage.onChanged.addListener(onStorageChangedHandler);

chrome.runtime.onMessageExternal.addListener((request, sender, sendResponse) => {
  if (request.message === 'checkExtension') {
    sendResponse({installed: true});
  }
});

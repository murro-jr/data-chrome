import {CLIENT_URL} from '../constants/env.js';

export async function getCookie(name) {
  const cookie = await chrome.cookies.get({name, url: CLIENT_URL});
  return cookie?.value;
}

export async function setCookie(name, value) {
  await chrome.cookies.set({name, value, url: CLIENT_URL});
}

export async function removeCookie(name) {
  // await chrome.cookies.remove({name, url: CLIENT_URL});
}

export async function getValueFromStorage(name, parse = false) {
  const storage = await chrome.storage.session.get();

  if (Object.keys(storage)?.length) {
    const item = storage[name];

    if (parse) {
      try {
        return JSON.parse(item);
      } catch {
        await removeValueFromStorage(name);
        return null;
      }
    }

    return item;
  }
}

export async function setValueToStorage(name, value) {
  await chrome.storage.session.set({[name]: JSON.stringify(value)});
}

export async function removeValueFromStorage(name) {
  await chrome.storage.session.remove(name);
}

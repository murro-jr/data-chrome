(async () => {
  const body = document.querySelector('body');
  if (!body) {
    return;
  }

  let isPopupOpened = false;

  const GRID_BTN_ID = 'grid-btn-ext-id';
  if (document.getElementById(GRID_BTN_ID)) {
    return;
  }

  const gridBtn = document.createElement('div');
  gridBtn.className = 'the-grid-extension-btn';
  gridBtn.id = GRID_BTN_ID;

  const GRID_Y = 'grid-y';

  const storage = await chrome.storage.session.get();
  if (storage && storage[GRID_Y]) {
    gridBtn.style.top = storage[GRID_Y];
  }

  const imageUrl = chrome.runtime.getURL('images/logo-grid-128.png');
  const logo = document.createElement('img');
  logo.className = 'the-grid-logo';
  logo.src = imageUrl;
  gridBtn.appendChild(logo);

  body.append(gridBtn);

  let isDragging = false;
  let offsetY = 0;
  let mousedownTimestamp = 0;

  gridBtn.addEventListener('click', (event) => {
    event.preventDefault();
    if (Date.now() - mousedownTimestamp < 170) {
      const message = isPopupOpened ? 'CLOSE_POPUP' : 'OPEN_POPUP';
      chrome.runtime.sendMessage(chrome.runtime.id, {type: message});
      isPopupOpened = !isPopupOpened;
      // chrome.runtime.sendMessage(chrome.runtime.id, {type: 'OPEN_POPUP'});
    }
  });

  gridBtn.addEventListener('mousedown', (event) => {
    event.preventDefault();

    gridBtn.style.cursor = 'grabbing';
    mousedownTimestamp = Date.now();

    isDragging = true;
    offsetY = event.clientY - gridBtn.getBoundingClientRect().top;
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  });

  function onMouseMove(e) {
    e.preventDefault();
    if (isDragging) {
      const newTop = e.clientY - offsetY;
      gridBtn.style.top = newTop + 'px'; // Update position
    }
  }

  // Stop dragging when mouse is released
  function onMouseUp() {
    gridBtn.style.cursor = 'pointer';

    isDragging = false;
    chrome.storage.session.set({[GRID_Y]: gridBtn.style.top});

    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  }
})();

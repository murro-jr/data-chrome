(async () => {
  const GRID_BTN_ID = 'grid-btn-ext-id';

  const gridBtn = document.getElementById(GRID_BTN_ID);
  if (gridBtn) {
    gridBtn.parentNode.removeChild(gridBtn);
  }
})();

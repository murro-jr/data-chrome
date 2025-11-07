import './filterPanelList.css';

import PropTypes from 'prop-types';

export function FilterPanelCountryList({items, selectedItems, handleSelect}) {
  return (
    <div className={'filter-panel-list-wrapper'}>
      {items.map((i, j) => (
        <div
          className={`filter-panel-list-item ${selectedItems.includes(i.code) ? 'filter-panel-list-item-selected' : ''}`}
          key={j}
          onClick={() => handleSelect(i.code)}
        >
          <div>{i.name}</div>
          {selectedItems.includes(i.code) && <img src={'/images/icons/check-job-function.svg'} />}
        </div>
      ))}
    </div>
  );
}

FilterPanelCountryList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.object).isRequired,
  selectedItems: PropTypes.arrayOf(PropTypes.string).isRequired,
  handleSelect: PropTypes.func.isRequired,
};

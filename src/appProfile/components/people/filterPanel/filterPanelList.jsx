import './filterPanelList.css';

import PropTypes from 'prop-types';

export function FilterPanelList({items, selectedItems, handleSelect}) {
  return (
    <div className={'filter-panel-list-wrapper'}>
      {items.map((i, j) => (
        <div
          className={`filter-panel-list-item ${selectedItems.includes(i) ? 'filter-panel-list-item-selected' : ''}`}
          key={j}
          onClick={() => handleSelect(i)}
        >
          <div>{i}</div>
          {selectedItems.includes(i) && <img src={'/images/icons/check-job-function.svg'} />}
        </div>
      ))}
    </div>
  );
}

FilterPanelList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedItems: PropTypes.arrayOf(PropTypes.string).isRequired,
  handleSelect: PropTypes.func.isRequired,
};

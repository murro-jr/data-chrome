import './personnelNameFilterPanel.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Input} from '../../../../../common/components/input/input.jsx';
import {Popup} from '../../../popup/popup.jsx';
import {Tags} from '../../../tags/tags.jsx';

export function PersonnelNameFilterPanel({filters, handleClose, handleFetch}) {
  const [inputValue, setInputValue] = useState('');
  const [personnelName, setPersonnelName] = useState(filters.personnelName || []);

  useEffect(() => {
    setPersonnelName(filters.personnelName || []);
  }, [filters]);

  const handleClear = () => {
    if (!personnelName.length) {
      return;
    }

    const newFilters = {...filters};
    delete newFilters.personnelName;

    handleFetch(newFilters);
  };

  const handleChange = (value) => setInputValue(value);
  const handleKeyDown = ({keyCode}) => {
    if (keyCode === 13) {
      const newPersonnelNameValue = inputValue.trim();
      if (!newPersonnelNameValue) {
        return;
      }
      if (personnelName.includes(newPersonnelNameValue)) {
        return;
      }

      const newPersonnelName = [...personnelName, newPersonnelNameValue];
      const newFilters = {...filters, personnelName: newPersonnelName};
      handleFetch(newFilters);
      setInputValue('');
    }
  };
  const handleTagClick = (value) => {
    const newPersonnelName = new Set(personnelName);
    newPersonnelName.delete(value);
    const newFilters = {...filters, personnelName: [...newPersonnelName]};
    handleFetch(newFilters);
  };

  return (
    <Popup
      titleClassName={'personnel-header-title'}
      handleLeftBtnClick={handleClear}
      handleClose={handleClose}
      leftBtnTitle={'Clear'}
      leftBtnClassName={'clear-filter'}
      title={'Search personnel name'}
      noLineSeparator
    >
      <p className={'personnel-header-subtitle'}>Enter single or multiple keyword(s)</p>
      <Input
        className={'personnel-input'}
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={'e.g. John Doe'}
      />
      {Boolean(personnelName.length) && (
        <Tags tagsClassName={'personnel-tags-list'} items={personnelName} handleClick={handleTagClick} />
      )}
    </Popup>
  );
}

PersonnelNameFilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleFetch: PropTypes.func.isRequired,
};

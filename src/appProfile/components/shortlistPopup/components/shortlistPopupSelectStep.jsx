import './shortlistPopupSelectStep.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {OperationType} from '../../../constants/operationType.js';
import {Creatable} from '../../creatable/creatable.jsx';
import {Popup} from '../../popup/popup.jsx';

const formatOptions = (shortlists, operationType) => {
  return shortlists
    ? shortlists
        .filter((i) => (operationType === OperationType.COMPANY ? i.type === 'COMPANY' : i.type === 'PEOPLE'))
        .map((i) => ({
          label: i.name,
          value: i.name.toLowerCase().replace(/\W/g, ''),
          id: i.id,
        }))
    : [];
};

export function ShortlistPopupSelectStep({operationType, shortlists, handleClose, handleConfirmClick}) {
  const [options, setOptions] = useState(formatOptions(shortlists, operationType));
  const [selectedOptions, setSelectedOptions] = useState([]);

  useEffect(() => {
    setOptions(formatOptions(shortlists, operationType));
  }, [shortlists, operationType]);

  const handleCreateOption = (value) => {
    if (!value.trim().length) {
      return;
    }

    const newSelectedOptions = [...selectedOptions];
    newSelectedOptions.push({label: value, name: value, value});
    setSelectedOptions(newSelectedOptions);
  };

  const handleRightBtnClick = () => {
    handleConfirmClick(selectedOptions);
  };

  return (
    <Popup
      title={'Add to Shortlist'}
      handleClose={handleClose}
      leftBtnTitle={'Cancel'}
      leftBtnClassName={'shortlist-cancel'}
      handleLeftBtnClick={handleClose}
      rightBtnTitle={'Confirm'}
      rightBtnClassName={`${Boolean(selectedOptions?.length) ? 'shortlist-confirm' : 'disabled-btn'}`}
      rightBtnEnabled={Boolean(selectedOptions?.length)}
      handleRightBtnClick={handleRightBtnClick}
    >
      <div className={'sl-popup-first-step-container'}>
        <div className={'sl-add-to-list'}>Add to lists:</div>
        <Creatable
          handleCreateOption={handleCreateOption}
          selectedValues={selectedOptions}
          handleSelect={setSelectedOptions}
          placeholder={'Search or create'}
          options={options}
        />
      </div>
    </Popup>
  );
}

ShortlistPopupSelectStep.propTypes = {
  operationType: PropTypes.string.isRequired,
  shortlists: PropTypes.array.isRequired,

  handleClose: PropTypes.func.isRequired,
  handleConfirmClick: PropTypes.func.isRequired,
};

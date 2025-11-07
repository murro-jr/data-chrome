import './filterPanel.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {FilterPanelType} from '../../../constants/filterPanelType.js';
import {checkIsAccountFree} from '../../../lib/user.js';
import {Popup} from '../../popup/popup.jsx';
import {FilterPanelBtn} from './filterPanelBtn.jsx';

export function FilterPanel({shown, accountType, handleClose, handleClearAll, handleOpenPanel, filters}) {
  if (!shown) {
    return null;
  }

  const [filtersDisabled, setFiltersDisabled] = useState(checkIsAccountFree(accountType));
  useEffect(() => {
    setFiltersDisabled(checkIsAccountFree(accountType));
  }, [accountType]);

  return (
    <Popup
      titleClassName={'filter-panel-title'}
      handleLeftBtnClick={handleClearAll}
      handleClose={handleClose}
      leftBtnTitle={'Clear All'}
      leftBtnClassName={'filter-clear-all'}
      title={'Filter'}
      noLineSeparator
    >
      <div className={'filter-panel-list'}>
        <FilterPanelBtn
          enabled={!filtersDisabled}
          handleOpenPanel={handleOpenPanel}
          filters={filters}
          type={FilterPanelType.PERSONNEL_NAME}
          text={'Personnel Name'}
        />
        <FilterPanelBtn
          enabled={!filtersDisabled}
          handleOpenPanel={handleOpenPanel}
          filters={filters}
          type={FilterPanelType.JOB_FUNCTION}
          text={'Job Function'}
        />
        <FilterPanelBtn
          enabled={!filtersDisabled}
          handleOpenPanel={handleOpenPanel}
          filters={filters}
          type={FilterPanelType.SENIORITY}
          text={'Seniority'}
        />
        <FilterPanelBtn
          enabled={!filtersDisabled}
          handleOpenPanel={handleOpenPanel}
          filters={filters}
          type={FilterPanelType.JOB_TITLE}
          text={'Job Title'}
        />
        <FilterPanelBtn
          enabled={!filtersDisabled}
          handleOpenPanel={handleOpenPanel}
          filters={filters}
          type={FilterPanelType.PEOPLE_LOCATION}
          text={'People Location'}
        />
        <FilterPanelBtn
          enabled={!filtersDisabled}
          handleOpenPanel={handleOpenPanel}
          filters={filters}
          type={FilterPanelType.EMAIL_VALIDITY}
          text={'Email Validity'}
        />
      </div>
    </Popup>
  );
}

FilterPanel.propTypes = {
  accountType: PropTypes.string.isRequired,
  filters: PropTypes.object.isRequired,
  shown: PropTypes.bool.isRequired,
  handleOpenPanel: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleClearAll: PropTypes.func.isRequired,
};

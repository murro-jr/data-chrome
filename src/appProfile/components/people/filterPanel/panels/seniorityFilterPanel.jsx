import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Popup} from '../../../popup/popup.jsx';
import {FilterPanelList} from '../filterPanelList.jsx';

const items = [
  'Founder & Owner',
  'C Suite',
  'Director',
  'VP',
  'General Manager / Country Manager',
  'Head',
  'Lead',
  'Manager',
  'Senior',
  'Others',
];

export function SeniorityFilterPanel({filters, handleClose, handleFetch}) {
  const [jobSeniority, setJobSeniority] = useState(filters.jobSeniority || []);

  useEffect(() => {
    setJobSeniority(filters.jobSeniority || []);
  }, [filters]);

  const handleClear = () => {
    if (!jobSeniority.length) {
      return;
    }

    const newFilters = {...filters};
    delete newFilters.jobSeniority;

    handleFetch(newFilters);
  };

  const handleSelect = (item) => {
    const newJobSeniority = new Set(jobSeniority);

    if (jobSeniority.includes(item)) {
      newJobSeniority.delete(item);
    } else {
      newJobSeniority.add(item);
    }

    const newFilters = {...filters, jobSeniority: [...newJobSeniority]};
    handleFetch(newFilters);
  };

  return (
    <Popup
      titleClassName={'seniority-header-title'}
      handleLeftBtnClick={handleClear}
      handleClose={handleClose}
      leftBtnTitle={'Clear'}
      leftBtnClassName={'clear-filter'}
      title={'Select seniority'}
      noLineSeparator
    >
      <FilterPanelList handleSelect={handleSelect} items={items} selectedItems={jobSeniority} />
    </Popup>
  );
}

SeniorityFilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleFetch: PropTypes.func.isRequired,
};

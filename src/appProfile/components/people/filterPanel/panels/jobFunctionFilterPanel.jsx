import './jobFunctionFilterPanel.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Popup} from '../../../popup/popup.jsx';
import {FilterPanelList} from '../filterPanelList.jsx';

const items = [
  'Accounting / Finance',
  'Administrative',
  'Consulting',
  'Customer Experience',
  'Design',
  'Education',
  'Engineering',
  'Human Resources',
  'IT / Product',
  'Legal / Compliance',
  'Marketing / Communications',
  'Medical & Healthcare',
  'Operations',
  'Purchase / Procurement',
  'Quality Assurance',
  'Research & Development',
  'Sales',
];

export function JobFunctionFilterPanel({filters, handleClose, handleFetch}) {
  const [jobFunction, setJobFunction] = useState(filters.jobFunction || []);

  useEffect(() => {
    setJobFunction(filters.jobFunction || []);
  }, [filters]);

  const handleClear = () => {
    if (!jobFunction.length) {
      return;
    }

    const newFilters = {...filters};
    delete newFilters.jobFunction;

    handleFetch(newFilters);
  };

  const handleSelect = (item) => {
    const newJobFunction = new Set(jobFunction);

    if (jobFunction.includes(item)) {
      newJobFunction.delete(item);
    } else {
      newJobFunction.add(item);
    }

    const newFilters = {...filters, jobFunction: [...newJobFunction]};
    handleFetch(newFilters);
  };

  return (
    <Popup
      titleClassName={'job-function-header-title'}
      handleLeftBtnClick={handleClear}
      handleClose={handleClose}
      leftBtnTitle={'Clear'}
      leftBtnClassName={'clear-filter'}
      title={'Select job function'}
      noLineSeparator
    >
      <FilterPanelList handleSelect={handleSelect} items={items} selectedItems={jobFunction} />
    </Popup>
  );
}

JobFunctionFilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleFetch: PropTypes.func.isRequired,
};
